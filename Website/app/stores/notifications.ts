import { defineStore } from 'pinia'
import { useAuthStore } from './auth'

export interface AppNotification {
  id: string
  type: string
  title: string
  body: string
  data: Record<string, any>
  readAt: string | null
  createdAt: string
}

export interface NotificationPreferences {
  emailActivity: boolean
  emailDigest: boolean
  push: boolean
}

export const useNotificationsStore = defineStore('notifications', {
  state: () => ({
    items: [] as AppNotification[],
    unreadCount: 0,
    loading: false,
    subscribed: false,
    // The newest live notification, shown as a toast until dismissed —
    // separate from `items` so the toast can be dismissed without
    // touching the dropdown list underneath it.
    toast: null as AppNotification | null,
    preferences: null as NotificationPreferences | null,
    preferencesLoading: false,
    preferencesSaving: false,
  }),

  actions: {
    mapNotification(n: any): AppNotification {
      return {
        id: n.id,
        type: n.type,
        title: n.title,
        body: n.body,
        data: n.data || {},
        readAt: n.read_at,
        createdAt: n.created_at,
      }
    },

    async fetch() {
      if (!import.meta.client) return
      const authStore = useAuthStore()
      if (!authStore.token) return

      this.loading = true
      try {
        const data = await useApi<any>('/notifications')
        this.items = (data.notifications || []).map((n: any) => this.mapNotification(n))
        this.unreadCount = data.unread_count || 0
      } catch (err) {
        console.error('Failed to fetch notifications:', err)
      } finally {
        this.loading = false
      }
    },

    async fetchUnreadCount() {
      if (!import.meta.client) return
      const authStore = useAuthStore()
      if (!authStore.token) return

      try {
        const data = await useApi<any>('/notifications/unread-count')
        this.unreadCount = data.unread_count || 0
      } catch (err) {
        console.error('Failed to fetch unread notification count:', err)
      }
    },

    async markRead(id: string) {
      const item = this.items.find((n) => n.id === id)
      if (item?.readAt) return

      if (item) item.readAt = new Date().toISOString()
      this.unreadCount = Math.max(0, this.unreadCount - 1)

      try {
        await useApi(`/notifications/${id}/read`, { method: 'POST' })
      } catch (err) {
        console.error('Failed to mark notification as read:', err)
      }
    },

    async markAllRead() {
      const hadUnread = this.unreadCount > 0
      this.items.forEach((n) => { if (!n.readAt) n.readAt = new Date().toISOString() })
      this.unreadCount = 0

      if (!hadUnread) return
      try {
        await useApi('/notifications/read-all', { method: 'POST' })
      } catch (err) {
        console.error('Failed to mark all notifications as read:', err)
      }
    },

    // The recipient's channel is `App.Models.User.{id}` — the same one
    // Laravel's notification broadcasting targets by default (see
    // channels.php), so no extra channel authorization is needed here.
    subscribe() {
      if (!import.meta.client || this.subscribed) return
      const authStore = useAuthStore()
      if (!authStore.user) return
      const { $echo } = useNuxtApp()
      if (!$echo) return
      this.subscribed = true

      ;($echo as any)
        .private(`App.Models.User.${authStore.user.id}`)
        .listen('.notification.created', (e: any) => {
          const notification = this.mapNotification(e)
          this.items.unshift(notification)
          this.unreadCount += 1
          this.toast = notification
        })
    },

    unsubscribe() {
      if (import.meta.client) {
        const authStore = useAuthStore()
        const { $echo } = useNuxtApp()
        if (authStore.user) {
          ;(($echo as any) || null)?.leave(`App.Models.User.${authStore.user.id}`)
        }
      }
      this.subscribed = false
      this.items = []
      this.unreadCount = 0
      this.toast = null
      this.preferences = null
    },

    dismissToast(id: string) {
      if (this.toast?.id === id) this.toast = null
    },

    async fetchPreferences() {
      if (!import.meta.client) return
      const authStore = useAuthStore()
      if (!authStore.token) return

      this.preferencesLoading = true
      try {
        const data = await useApi<any>('/notification-preferences')
        this.preferences = {
          emailActivity: !!data.notify_email_activity,
          emailDigest: !!data.notify_email_digest,
          push: !!data.notify_push,
        }
      } catch (err) {
        console.error('Failed to fetch notification preferences:', err)
      } finally {
        this.preferencesLoading = false
      }
    },

    // Persists all three toggles at once — the Settings page's Save button
    // covers the whole Notifications card, not a per-toggle autosave.
    async savePreferences(prefs: NotificationPreferences): Promise<boolean> {
      const authStore = useAuthStore()
      if (!authStore.token) return false

      this.preferencesSaving = true
      try {
        const data = await useApi<any>('/notification-preferences', {
          method: 'PUT',
          body: {
            notify_email_activity: prefs.emailActivity,
            notify_email_digest: prefs.emailDigest,
            notify_push: prefs.push,
          },
        })
        this.preferences = {
          emailActivity: !!data.notify_email_activity,
          emailDigest: !!data.notify_email_digest,
          push: !!data.notify_push,
        }
        return true
      } catch (err) {
        console.error('Failed to save notification preferences:', err)
        return false
      } finally {
        this.preferencesSaving = false
      }
    },
  },
})
