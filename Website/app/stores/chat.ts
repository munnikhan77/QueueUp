import { defineStore } from 'pinia'
import { useAuthStore } from './auth'

export interface ChatOtherUser {
  id: number | string
  name: string
  initial: string
  color: string
}

export interface ChatConversation {
  id: number
  otherUser: ChatOtherUser | null
  lastMessage: string | null
  lastMessageAt: string | null
  unreadCount: number
}

export interface ChatMessage {
  id: number
  conversationId: number
  body: string
  createdAt: string
  isMine: boolean
  sender: ChatOtherUser
}

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [] as ChatConversation[],
    messagesByConversation: {} as Record<number, ChatMessage[]>,
    activeConversationId: null as number | null,
    loadingConversations: false,
    loadingMessages: false,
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
      return {
        id: c.id,
        otherUser: c.other_user
          ? { id: c.other_user.id, name: c.other_user.name, initial: c.other_user.initial, color: c.other_user.color }
          : null,
        lastMessage: c.last_message,
        lastMessageAt: c.last_message_at,
        unreadCount: c.unread_count || 0,
      }
    },

    mapMessage(m: any): ChatMessage {
      const authStore = useAuthStore()
      return {
        id: m.id,
        conversationId: m.conversation_id,
        body: m.body,
        createdAt: m.created_at,
        isMine: authStore.user != null && String(m.user.id) === String(authStore.user.id),
        sender: { id: m.user.id, name: m.user.name, initial: m.user.initial, color: m.user.color },
      }
    },

    async fetchConversations() {
      if (!import.meta.client) return
      const authStore = useAuthStore()
      if (!authStore.token) return

      this.loadingConversations = true
      try {
        const data = await useApi<any[]>('/conversations')
        this.conversations = data.map((c) => this.mapConversation(c))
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

        await this.openConversation(conversation.id)
        return conversation.id
      } catch (err) {
        console.error('Failed to start conversation:', err)
        return null
      }
    },

    async openConversation(conversationId: number) {
      if (this.activeConversationId === conversationId) return

      this.closeActiveConversation()
      this.activeConversationId = conversationId

      if (!this.messagesByConversation[conversationId]) {
        await this.fetchMessages(conversationId)
      }

      this.subscribeTo(conversationId)
      this.markRead(conversationId)
    },

    closeActiveConversation() {
      if (this.activeConversationId != null && import.meta.client) {
        const { $echo } = useNuxtApp()
        ;(($echo as any) || null)?.leave(`conversation.${this.activeConversationId}`)
      }
      this.activeConversationId = null
    },

    subscribeTo(conversationId: number) {
      if (!import.meta.client) return
      const { $echo } = useNuxtApp()
      if (!$echo) return

      ;($echo as any)
        .private(`conversation.${conversationId}`)
        .listen('.message.sent', (e: any) => {
          this.handleIncoming(this.mapMessage(e))
        })
    },

    handleIncoming(message: ChatMessage) {
      const list = this.messagesByConversation[message.conversationId] || []
      if (list.some((m) => m.id === message.id)) return
      list.push(message)
      this.messagesByConversation[message.conversationId] = list

      const conv = this.conversations.find((c) => c.id === message.conversationId)
      if (conv) {
        conv.lastMessage = message.body
        conv.lastMessageAt = message.createdAt
        if (message.conversationId !== this.activeConversationId && !message.isMine) {
          conv.unreadCount += 1
        }
      }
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

    async sendMessage(body: string) {
      const conversationId = this.activeConversationId
      const authStore = useAuthStore()
      if (!conversationId || !authStore.token || !body.trim()) return

      try {
        const data = await useApi<any>(`/conversations/${conversationId}/messages`, {
          method: 'POST',
          body: { body: body.trim() },
        })
        this.handleIncoming(this.mapMessage(data))
      } catch (err) {
        console.error('Failed to send message:', err)
      }
    },

    async markRead(conversationId: number) {
      const authStore = useAuthStore()
      if (!authStore.token) return
      try {
        await useApi(`/conversations/${conversationId}/read`, {
          method: 'POST',
        })
        const conv = this.conversations.find((c) => c.id === conversationId)
        if (conv) conv.unreadCount = 0
      } catch (err) {
        console.error('Failed to mark conversation as read:', err)
      }
    },
  },
})
