import { defineStore } from 'pinia'
import { markRaw } from 'vue'

// Free public STUN servers — enough to connect on most networks (same wifi,
// most home routers). Some networks (corporate NAT, symmetric NAT, some
// carriers) need a TURN relay to connect at all; none is configured here.
const ICE_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
]

const RING_TIMEOUT_MS = 45000

// Some browser builds generate an RTP CNAME formatted like a Windows GUID
// (braces included), e.g. `a=ssrc:123 cname:{6633...-...}`. Curly braces
// aren't valid SDP token characters, so any browser with a stricter parser
// rejects the entire session description over one cosmetic line. Strip the
// braces before it's ever sent or applied so it round-trips as valid SDP.
function sanitizeSdp(sdp: string): string {
  return sdp.replace(/cname:\{([^}]*)\}/g, 'cname:$1')
}

export type CallStatus = 'ringing-outgoing' | 'ringing-incoming' | 'connecting' | 'ongoing'
export type CallEndReason = 'hangup' | 'reject' | 'cancelled' | 'busy' | 'timeout'

export interface CallOtherUser {
  id: number | string
  name: string
  initial: string
  color: string
}

export interface ActiveCall {
  id: number
  conversationId: number
  role: 'caller' | 'callee'
  status: CallStatus
  otherUser: CallOtherUser
}

// WebRTC objects (peer connection, pending ICE queue) aren't plain reactive
// data and don't need to be — kept as module-level state alongside the
// store rather than inside Pinia's reactive state.
let peerConnection: RTCPeerConnection | null = null
let pendingCandidates: RTCIceCandidateInit[] = []
let pendingOfferSdp: RTCSessionDescriptionInit | null = null
let awaitingOffer = false
let ringTimeoutId: ReturnType<typeof setTimeout> | null = null
let durationTicker: ReturnType<typeof setInterval> | null = null

export const useCallStore = defineStore('call', {
  state: () => ({
    activeCall: null as ActiveCall | null,
    localStream: null as MediaStream | null,
    remoteStream: null as MediaStream | null,
    micEnabled: true,
    elapsedSeconds: 0,
    error: '',
  }),

  actions: {
    createPeerConnection(): RTCPeerConnection {
      const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS })

      pc.onicecandidate = (e) => {
        if (e.candidate && this.activeCall) {
          useApi(`/conversations/${this.activeCall.conversationId}/calls/${this.activeCall.id}/signal`, {
            method: 'POST',
            body: { type: 'candidate', payload: e.candidate.toJSON() },
          }).catch(() => {})
        }
      }

      pc.ontrack = (e) => {
        this.remoteStream = markRaw(e.streams[0])
      }

      return pc
    },

    async attachLocalMedia(): Promise<boolean> {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        this.localStream = markRaw(stream)
        this.micEnabled = true
        return true
      } catch (err: any) {
        console.error('Failed to access mic:', err)
        this.error = this.describeMediaError(err)
        return false
      }
    },

    describeMediaError(err: any): string {
      switch (err?.name) {
        case 'NotAllowedError':
        case 'PermissionDeniedError':
          return 'Mic permission was denied — allow access in your browser and try again.'
        case 'NotFoundError':
        case 'DevicesNotFoundError':
          return 'No microphone found on this device.'
        case 'NotReadableError':
        case 'TrackStartError':
          return 'Your mic is already in use by another app or browser tab.'
        default:
          return 'Could not access your microphone.'
      }
    },

    // Caller side — start a new call.
    async startCall(conversationId: number, otherUser: CallOtherUser) {
      if (this.activeCall) return
      this.error = ''

      let call: any
      try {
        call = await useApi<any>(`/conversations/${conversationId}/calls`, {
          method: 'POST',
        })
      } catch (err: any) {
        this.error = err?.response?._data?.message || err?.data?.message || 'Could not start the call.'
        return
      }

      this.activeCall = {
        id: call.id,
        conversationId,
        role: 'caller',
        status: 'ringing-outgoing',
        otherUser,
      }

      ringTimeoutId = setTimeout(() => this.endCall('timeout'), RING_TIMEOUT_MS)

      const gotMedia = await this.attachLocalMedia()
      if (!gotMedia || !this.activeCall) {
        await this.endCall('cancelled')
        return
      }

      peerConnection = markRaw(this.createPeerConnection())
      this.localStream!.getTracks().forEach((track) => peerConnection!.addTrack(track, this.localStream!))

      const offer = await peerConnection.createOffer()
      await peerConnection.setLocalDescription(offer)

      await useApi(`/conversations/${conversationId}/calls/${call.id}/signal`, {
        method: 'POST',
        body: { type: 'offer', payload: { sdp: sanitizeSdp(offer.sdp), type: offer.type } },
      }).catch(() => {})
    },

    // Callee side — an incoming call started ringing.
    handleRinging(payload: any) {
      if (this.activeCall) {
        // Already on a call — auto-decline as busy.
        useApi(`/conversations/${payload.conversation_id}/calls/${payload.id}/end`, {
          method: 'POST',
          body: { reason: 'busy' },
        }).catch(() => {})
        return
      }

      this.activeCall = {
        id: payload.id,
        conversationId: payload.conversation_id,
        role: 'callee',
        status: 'ringing-incoming',
        otherUser: payload.caller,
      }
    },

    // Callee side — user tapped Accept.
    async acceptCall() {
      if (!this.activeCall || this.activeCall.role !== 'callee') return
      this.error = ''
      this.activeCall.status = 'connecting'

      const gotMedia = await this.attachLocalMedia()
      if (!gotMedia || !this.activeCall) {
        await this.endCall('reject')
        return
      }

      peerConnection = markRaw(this.createPeerConnection())
      this.localStream!.getTracks().forEach((track) => peerConnection!.addTrack(track, this.localStream!))

      if (pendingOfferSdp) {
        await this.completeAccept()
      } else {
        // Offer SDP hasn't arrived yet (caller is still setting up their
        // media) — finish the handshake as soon as handleSignal sees it.
        awaitingOffer = true
      }
    },

    async completeAccept() {
      if (!peerConnection || !pendingOfferSdp || !this.activeCall) return
      // Guards the same way as handleAccepted — a redelivered/duplicate
      // offer once we've already answered would otherwise throw.
      if (peerConnection.signalingState !== 'stable') return
      awaitingOffer = false

      try {
        await peerConnection.setRemoteDescription(
          new RTCSessionDescription({ ...pendingOfferSdp, sdp: sanitizeSdp(pendingOfferSdp.sdp || '') })
        )
      } catch (err: any) {
        console.error('Failed to apply incoming offer:', err)
        this.error = `Could not connect the call (${err?.message || 'bad connection data'}).`
        await this.endCall('reject')
        return
      }
      pendingOfferSdp = null
      for (const candidate of pendingCandidates) {
        await peerConnection.addIceCandidate(candidate).catch(() => {})
      }
      pendingCandidates = []

      const answer = await peerConnection.createAnswer()
      await peerConnection.setLocalDescription(answer)

      try {
        await useApi(`/conversations/${this.activeCall.conversationId}/calls/${this.activeCall.id}/answer`, {
          method: 'POST',
          body: { sdp: { sdp: sanitizeSdp(answer.sdp || ''), type: answer.type } },
        })
      } catch (err: any) {
        console.error('Failed to answer call:', err)
        this.error = err?.response?._data?.message || err?.data?.message || 'Could not connect the call.'
        await this.endCall('reject')
        return
      }

      if (this.activeCall) {
        this.activeCall.status = 'ongoing'
        this.startDurationTicker()
      }
    },

    // Relay of SDP offer / trickled ICE candidates from the other side.
    async handleSignal(payload: any) {
      if (!this.activeCall || this.activeCall.id !== payload.call_id) return

      if (payload.type === 'offer') {
        pendingOfferSdp = payload.payload
        if (awaitingOffer) await this.completeAccept()
      } else if (payload.type === 'candidate') {
        if (peerConnection?.remoteDescription) {
          await peerConnection.addIceCandidate(payload.payload).catch(() => {})
        } else {
          pendingCandidates.push(payload.payload)
        }
      }
    },

    // Caller side — the callee accepted; their answer SDP arrives here.
    async handleAccepted(payload: any) {
      if (!this.activeCall || this.activeCall.id !== payload.call_id || !peerConnection) return

      // Only valid when we're actually waiting on an answer to our offer.
      // A duplicate/late "accepted" event (retry, redelivered broadcast)
      // would otherwise throw "Cannot set remote answer in state stable"
      // once it's already been applied.
      if (peerConnection.signalingState !== 'have-local-offer') return

      if (ringTimeoutId) {
        clearTimeout(ringTimeoutId)
        ringTimeoutId = null
      }

      try {
        await peerConnection.setRemoteDescription(
          new RTCSessionDescription({ ...payload.sdp, sdp: sanitizeSdp(payload.sdp?.sdp || '') })
        )
      } catch (err: any) {
        console.error('Failed to apply call answer:', err)
        this.error = `Could not connect the call (${err?.message || 'bad connection data'}).`
        await this.endCall('hangup')
        return
      }

      for (const candidate of pendingCandidates) {
        await peerConnection.addIceCandidate(candidate).catch(() => {})
      }
      pendingCandidates = []

      this.activeCall.status = 'ongoing'
      this.startDurationTicker()
    },

    // Either side ended the call (hangup, reject, cancelled, busy, timeout).
    handleEnded(payload: any) {
      if (!this.activeCall || this.activeCall.id !== payload.call_id) return
      this.teardown()
    },

    // Local user hangs up / cancels / rejects.
    async endCall(reason: CallEndReason) {
      if (!this.activeCall) return
      const { conversationId, id } = this.activeCall
      this.teardown()
      await useApi(`/conversations/${conversationId}/calls/${id}/end`, {
        method: 'POST',
        body: { reason },
      }).catch(() => {})
    },

    startDurationTicker() {
      this.elapsedSeconds = 0
      if (durationTicker) clearInterval(durationTicker)
      durationTicker = setInterval(() => {
        this.elapsedSeconds += 1
      }, 1000)
    },

    toggleMic() {
      if (!this.localStream) return
      this.micEnabled = !this.micEnabled
      this.localStream.getAudioTracks().forEach((t) => (t.enabled = this.micEnabled))
    },

    teardown() {
      if (ringTimeoutId) {
        clearTimeout(ringTimeoutId)
        ringTimeoutId = null
      }
      if (durationTicker) {
        clearInterval(durationTicker)
        durationTicker = null
      }
      peerConnection?.getSenders().forEach((s) => s.track?.stop())
      peerConnection?.close()
      peerConnection = null

      this.localStream?.getTracks().forEach((t) => t.stop())
      this.localStream = null
      this.remoteStream = null

      pendingCandidates = []
      pendingOfferSdp = null
      awaitingOffer = false

      this.activeCall = null
      this.micEnabled = true
      this.elapsedSeconds = 0
    },

    clearError() {
      this.error = ''
    },
  },
})
