import { defineStore } from 'pinia'
import { useChatStore } from './chat'
import { useCommentsStore } from './comments'
import { useCallStore } from './call'
import { useNotificationsStore } from './notifications'

export interface AuthUser {
  id: string | number
  name: string
  username: string
  email: string
  avatar?: string
  provider?: string
  role?: 'player' | 'admin'
  avatarInitial?: string
  avatarColor?: string
  country?: string
  dob?: string
  gender?: string
  games?: string[]
  languages?: string[]
  interest?: string
  about_me?: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as AuthUser | null,
    token: null as string | null,
    isAuthenticated: false,
    isLoading: false,
    error: '',
  }),

  actions: {
    init() {
      if (import.meta.client) {
        const savedToken = localStorage.getItem('queueup_token')
        const savedUser = localStorage.getItem('queueup_user')
        if (savedToken && savedUser) {
          try {
            this.token = savedToken
            this.user = JSON.parse(savedUser)
            this.isAuthenticated = true
          } catch {
            this.logout()
          }
        }
      }
    },

    setSession(token: string, user: AuthUser) {
      const colors = ['#7c3aed', '#6366f1', '#06b6d4', '#10b981', '#f97316', '#ef4444', '#a855f7']
      const randomColor = colors[Math.floor(Math.random() * colors.length)]

      this.token = token
      this.user = {
        ...user,
        avatarInitial: (user.username || user.name || 'U').charAt(0).toUpperCase(),
        avatarColor: user.avatarColor || randomColor
      }
      this.isAuthenticated = true

      if (import.meta.client) {
        localStorage.setItem('queueup_token', token)
        localStorage.setItem('queueup_user', JSON.stringify(this.user))
      }
    },

    // Merges fresh fields from the server (e.g. after saving Settings >
    // Profile) into the current session without touching the token.
    updateUser(user: AuthUser) {
      if (!this.user) return

      this.user = {
        ...this.user,
        ...user,
        avatarInitial: (user.username || user.name || this.user.username || 'U').charAt(0).toUpperCase(),
        avatarColor: user.avatarColor || this.user.avatarColor,
      }

      if (import.meta.client) {
        localStorage.setItem('queueup_user', JSON.stringify(this.user))
      }
    },

    async signup(username: string, email: string, password: string) {
      this.isLoading = true
      this.error = ''

      try {
        const response = await useApi<any>('/auth/register', {
          method: 'POST',
          body: {
            name: username,
            username: username,
            email: email,
            password: password,
            password_confirmation: password,
          }
        })

        this.setSession(response.token, response.user)
        this.isLoading = false
        return true
      } catch (err: any) {
        this.error = err.response?._data?.message || err.message || 'Registration failed'
        this.isLoading = false
        return false
      }
    },

    async login(loginInput: string, password: string) {
      this.isLoading = true
      this.error = ''

      try {
        const response = await useApi<any>('/auth/login', {
          method: 'POST',
          body: {
            login: loginInput,
            password: password,
          }
        })

        this.setSession(response.token, response.user)
        this.isLoading = false
        return true
      } catch (err: any) {
        this.error = err.response?._data?.message || 'Invalid login credentials'
        this.isLoading = false
        return false
      }
    },

    async logout() {
      if (this.token) {
        try {
          // Revokes every token for this user server-side, not just the one
          // this tab is holding — logging out ends every active session.
          await useApi('/auth/logout', { method: 'POST' })
        } catch (e) {
          // Token may already be invalid/expired — still clear local state below.
        }
      }
      this.forceLogout()
    },

    // Clears the local session only, without calling the backend. Used when
    // a request comes back 401 (token already invalid/expired/revoked) so we
    // don't loop trying to hit an API we know will reject us.
    forceLogout() {
      this.user = null
      this.token = null
      this.isAuthenticated = false
      this.error = ''
      if (import.meta.client) {
        localStorage.removeItem('queueup_token')
        localStorage.removeItem('queueup_user')
        // Drop any live channel subscriptions held under the old token so
        // they don't linger (or leak into a different user's session on
        // the same tab).
        useChatStore().unsubscribeAll()
        useCommentsStore().unsubscribeAll()
        useCallStore().teardown()
        useNotificationsStore().unsubscribe()
      }
    },

    clearError() {
      this.error = ''
    },
  },
})
