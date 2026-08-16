import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import { useCallStore } from './call'

export interface ChatOtherUser {
  id: number | string
  name: string
  initial: string
  color: string
  avatar?: string | null
}

export interface ChatConversation {
  id: number
  otherUser: ChatOtherUser | null
  lastMessage: string | null
  lastMessageAt: string | null
  unreadCount: number
  otherLastReadMessageId: number | null
  otherLastDeliveredMessageId: number | null
  isOtherTyping: boolean
}

export interface ChatMessageReplyTo {
  id: number
  body: string | null
  isDeleted: boolean
  senderName: string
}

export interface ChatMessageForwardedFrom {
  senderName: string
}

export interface ChatMessage {
  id: number
  conversationId: number
  body: string | null
  isDeleted: boolean
  createdAt: string
  isMine: boolean
  sender: ChatOtherUser
  replyTo: ChatMessageReplyTo | null
  forwardedFrom: ChatMessageForwardedFrom | null
}

export type MessageStatus = 'sent' | 'delivered' | 'read'

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [] as ChatConversation[],
    messagesByConversation: {} as Record<number, ChatMessage[]>,
    activeConversationId: null as number | null,
    loadingConversations: false,
    loadingMessages: false,
    // Every conversation we're subscribed to, not just the open one — so
    // new messages/status updates for background chats still arrive live.
    subscribedConversationIds: new Set<number>(),
    // A toast for the last message that arrived while its conversation
    // wasn't the one actively open — cleared automatically after a few
    // seconds, or immediately if the user opens that conversation.
    notification: null as {
      id: number
      conversationId: number
      senderName: string
      senderInitial: string
      senderColor: string
      senderAvatar?: string | null
      body: string
    } | null,
  }),

  getters: {
    activeMessages(state): ChatMessage[] {
      return state.activeConversationId
        ? state.messagesByConversation[state.activeConversationId] || []
        : []
    },
  },

  actions: {
    mapConversation(c: any): ChatConversation {
      const existing = this.conversations.find((x) => x.id === c.id)
      return {
        id: c.id,
        otherUser: c.other_user
          ? { id: c.other_user.id, name: c.other_user.name, initial: c.other_user.initial, color: c.other_user.color, avatar: c.other_user.avatar }
          : null,
        lastMessage: c.last_message,
        lastMessageAt: c.last_message_at,
        unreadCount: c.unread_count || 0,
        otherLastReadMessageId: c.other_last_read_message_id ?? null,
        otherLastDeliveredMessageId: c.other_last_delivered_message_id ?? null,
        // Typing state is ephemeral/local — never overwrite it from a REST response.
        isOtherTyping: existing?.isOtherTyping ?? false,
      }
    },

    mapMessage(m: any): ChatMessage {
      const authStore = useAuthStore()
      return {
        id: m.id,
        conversationId: m.conversation_id,
        body: m.is_deleted ? null : m.body,
        isDeleted: !!m.is_deleted,
        createdAt: m.created_at,
        isMine: m.is_mine != null
          ? !!m.is_mine
          : (authStore.user != null && String(m.user.id) === String(authStore.user.id)),
        sender: { id: m.user.id, name: m.user.name, initial: m.user.initial, color: m.user.color, avatar: m.user.avatar },
        replyTo: m.reply_to
          ? { id: m.reply_to.id, body: m.reply_to.is_deleted ? null : m.reply_to.body, isDeleted: !!m.reply_to.is_deleted, senderName: m.reply_to.sender_name }
          : null,
        forwardedFrom: m.forwarded_from ? { senderName: m.forwarded_from.sender_name } : null,
      }
    },

    // Only meaningful for messages I sent — ticks aren't shown on incoming messages.
    messageStatus(message: ChatMessage): MessageStatus {
      const conv = this.conversations.find((c) => c.id === message.conversationId)
      if (!conv) return 'sent'
      if (conv.otherLastReadMessageId != null && message.id <= conv.otherLastReadMessageId) return 'read'
      if (conv.otherLastDeliveredMessageId != null && message.id <= conv.otherLastDeliveredMessageId) return 'delivered'
      return 'sent'
    },

    async fetchConversations() {
      if (!import.meta.client) return
      const authStore = useAuthStore()
      if (!authStore.token) return

      this.loadingConversations = true
      try {
        const data = await useApi<any[]>('/conversations')
        this.conversations = data.map((c) => this.mapConversation(c))
        this.conversations.forEach((c) => this.subscribeTo(c.id))
      } catch (err) {
        console.error('Failed to fetch conversations:', err)
      } finally {
        this.loadingConversations = false
      }
    },

    // Finds or creates a real 1:1 conversation with another user, then opens it.
    async startConversationWith(userId: number | string): Promise<number | null> {
      const authStore = useAuthStore()
      if (!authStore.token) return null

      try {
        const data = await useApi<any>('/conversations', {
          method: 'POST',
          body: { user_id: userId },
        })
        const conversation = this.mapConversation(data)

        const idx = this.conversations.findIndex((c) => c.id === conversation.id)
        if (idx === -1) this.conversations.unshift(conversation)
        else this.conversations[idx] = conversation
        this.subscribeTo(conversation.id)

        await this.openConversation(conversation.id)
        return conversation.id
      } catch (err) {
        console.error('Failed to start conversation:', err)
        return null
      }
    },

    async openConversation(conversationId: number) {
      if (this.notification?.conversationId === conversationId) this.notification = null
      if (this.activeConversationId === conversationId) return
      this.activeConversationId = conversationId

      // Always pull the latest history on open — a cached copy from earlier
      // this session can be stale (e.g. messages that arrived while this
      // conversation wasn't the active one, before we subscribed to every
      // conversation's channel up front).
      await this.fetchMessages(conversationId)

      this.subscribeTo(conversationId)
      this.markRead(conversationId)
    },

    // We stay subscribed to every conversation's channel for the whole
    // session (see fetchConversations), so "closing" one just means it's no
    // longer the one shown in the message pane — it keeps receiving live
    // updates in the background.
    closeActiveConversation() {
      this.activeConversationId = null
    },

    subscribeTo(conversationId: number) {
      if (!import.meta.client) return
      if (this.subscribedConversationIds.has(conversationId)) return
      const { $echo } = useNuxtApp()
      if (!$echo) return
      this.subscribedConversationIds.add(conversationId)

      ;($echo as any)
        .private(`conversation.${conversationId}`)
        .listen('.message.sent', (e: any) => {
          this.handleIncoming(this.mapMessage(e))
        })
        .listen('.message.deleted', (e: any) => {
          this.handleDeleted(e.conversation_id, e.message_id)
        })
        .listen('.message.status-updated', (e: any) => {
          this.handleStatusUpdated(e.conversation_id, e.up_to_message_id, e.status)
        })
        .listen('.user.typing', (e: any) => {
          this.handleTyping(e.conversation_id, e.is_typing)
        })
        .listen('.call.ringing', (e: any) => {
          useCallStore().handleRinging(e)
        })
        .listen('.call.signal', (e: any) => {
          useCallStore().handleSignal(e)
        })
        .listen('.call.accepted', (e: any) => {
          useCallStore().handleAccepted(e)
        })
        .listen('.call.ended', (e: any) => {
          useCallStore().handleEnded(e)
        })
    },

    // Leaves every subscribed channel and clears all chat state. Call this
    // on logout — otherwise a stale subscription (holding the old, now
    // revoked token) lingers, and if a different user logs in on the same
    // tab without a full page reload they'd inherit the previous session's
    // open channels.
    unsubscribeAll() {
      if (import.meta.client) {
        const { $echo } = useNuxtApp()
        this.subscribedConversationIds.forEach((id) => {
          ;(($echo as any) || null)?.leave(`conversation.${id}`)
        })
      }
      this.subscribedConversationIds.clear()
      this.conversations = []
      this.messagesByConversation = {}
      this.activeConversationId = null
    },

    handleIncoming(message: ChatMessage) {
      const list = this.messagesByConversation[message.conversationId] || []
      if (list.some((m) => m.id === message.id)) return
      list.push(message)
      this.messagesByConversation[message.conversationId] = list

      const conv = this.conversations.find((c) => c.id === message.conversationId)
      if (conv) {
        conv.lastMessage = message.isDeleted ? 'This message was unsent' : message.body
        conv.lastMessageAt = message.createdAt
        conv.isOtherTyping = false
      }

      if (!message.isMine) {
        if (message.conversationId === this.activeConversationId) {
          this.markRead(message.conversationId)
        } else {
          if (conv) conv.unreadCount += 1
          this.markDelivered(message.conversationId, message.id)
          // activeConversationId is null unless the Chats page currently has
          // this exact conversation open, so this fires whenever the message
          // arrives while the user is elsewhere in the app.
          this.notification = {
            id: message.id,
            conversationId: message.conversationId,
            senderName: message.sender.name,
            senderInitial: message.sender.initial,
            senderColor: message.sender.color,
            senderAvatar: message.sender.avatar,
            body: message.isDeleted ? 'This message was unsent' : (message.body || ''),
          }
        }
      }
    },

    dismissNotification(id: number) {
      if (this.notification?.id === id) this.notification = null
    },

    handleDeleted(conversationId: number, messageId: number) {
      const list = this.messagesByConversation[conversationId]
      const msg = list?.find((m) => m.id === messageId)
      if (msg) {
        msg.isDeleted = true
        msg.body = null
      }
      const conv = this.conversations.find((c) => c.id === conversationId)
      if (conv && list && list[list.length - 1]?.id === messageId) {
        conv.lastMessage = 'This message was unsent'
      }
    },

    handleStatusUpdated(conversationId: number, upToMessageId: number, status: 'delivered' | 'read') {
      const conv = this.conversations.find((c) => c.id === conversationId)
      if (!conv) return
      if (status === 'read') {
        conv.otherLastReadMessageId = Math.max(conv.otherLastReadMessageId ?? 0, upToMessageId)
      }
      conv.otherLastDeliveredMessageId = Math.max(conv.otherLastDeliveredMessageId ?? 0, upToMessageId)
    },

    handleTyping(conversationId: number, isTyping: boolean) {
      const conv = this.conversations.find((c) => c.id === conversationId)
      if (conv) conv.isOtherTyping = isTyping
    },

    async fetchMessages(conversationId: number) {
      const authStore = useAuthStore()
      if (!authStore.token) return

      this.loadingMessages = true
      try {
        const data = await useApi<any[]>(`/conversations/${conversationId}/messages`)
        this.messagesByConversation[conversationId] = data.map((m) => this.mapMessage(m))
      } catch (err) {
        console.error('Failed to fetch messages:', err)
      } finally {
        this.loadingMessages = false
      }
    },

    async sendMessage(body: string, replyToMessageId?: number | null) {
      const conversationId = this.activeConversationId
      const authStore = useAuthStore()
      if (!conversationId || !authStore.token || !body.trim()) return

      try {
        const data = await useApi<any>(`/conversations/${conversationId}/messages`, {
          method: 'POST',
          body: { body: body.trim(), reply_to_message_id: replyToMessageId ?? null },
        })
        this.handleIncoming(this.mapMessage(data))
        this.sendTyping(conversationId, false)
      } catch (err) {
        console.error('Failed to send message:', err)
      }
    },

    async deleteMessage(conversationId: number, messageId: number) {
      const authStore = useAuthStore()
      if (!authStore.token) return
      try {
        await useApi(`/conversations/${conversationId}/messages/${messageId}`, { method: 'DELETE' })
        this.handleDeleted(conversationId, messageId)
      } catch (err) {
        console.error('Failed to unsend message:', err)
      }
    },

    async forwardMessage(
      conversationId: number,
      messageId: number,
      target: { targetConversationId?: number; targetUserId?: number | string }
    ): Promise<boolean> {
      const authStore = useAuthStore()
      if (!authStore.token) return false
      try {
        const data = await useApi<any>(`/conversations/${conversationId}/messages/${messageId}/forward`, {
          method: 'POST',
          body: {
            target_conversation_id: target.targetConversationId ?? null,
            target_user_id: target.targetUserId ?? null,
          },
        })
        const mapped = this.mapMessage(data.message)
        this.handleIncoming(mapped)
        await this.fetchConversations()
        return true
      } catch (err) {
        console.error('Failed to forward message:', err)
        return false
      }
    },

    async markRead(conversationId: number) {
      const authStore = useAuthStore()
      if (!authStore.token) return
      try {
        await useApi(`/conversations/${conversationId}/read`, { method: 'POST' })
        const conv = this.conversations.find((c) => c.id === conversationId)
        if (conv) conv.unreadCount = 0
      } catch (err) {
        console.error('Failed to mark conversation as read:', err)
      }
    },

    async markDelivered(conversationId: number, messageId?: number) {
      const authStore = useAuthStore()
      if (!authStore.token) return
      try {
        await useApi(`/conversations/${conversationId}/delivered`, {
          method: 'POST',
          body: { message_id: messageId ?? null },
        })
      } catch (err) {
        console.error('Failed to mark delivered:', err)
      }
    },

    sendTyping(conversationId: number, isTyping: boolean) {
      const authStore = useAuthStore()
      if (!authStore.token) return
      useApi(`/conversations/${conversationId}/typing`, {
        method: 'POST',
        body: { is_typing: isTyping },
      }).catch(() => {})
    },
  },
})
