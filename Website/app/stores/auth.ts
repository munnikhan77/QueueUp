import { defineStore } from 'pinia'

export interface AuthUser {
  id: string | number
  name: string
  username: string
  email: string
  avatar?: string
  provider?: string
  avatarInitial?: string
  avatarColor?: string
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

    async signup(username: string, email: string, password: string) {
      this.isLoading = true
      this.error = ''

      try {
        const response = await $fetch<any>('http://localhost:8000/api/auth/register', {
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
        const response = await $fetch<any>('http://localhost:8000/api/auth/login', {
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
          await $fetch('http://localhost:8000/api/auth/logout', { 
            method: 'POST', 
            headers: { Authorization: `Bearer ${this.token}` } 
          })
        } catch (e) {
          // Ignore
        }
      }
      this.user = null
      this.token = null
      this.isAuthenticated = false
      this.error = ''
      if (import.meta.client) {
        localStorage.removeItem('queueup_token')
        localStorage.removeItem('queueup_user')
      }
    },

    clearError() {
      this.error = ''
    },
  },
})
