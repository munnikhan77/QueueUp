import { defineStore } from 'pinia'

export interface AuthUser {
  id: string
  name: string
  username: string
  email: string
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

    async signup(username: string, email: string, password: string) {
      this.isLoading = true
      this.error = ''

      try {
        const response = await $fetch<any>('http://localhost:8000/api/auth/register', {
          method: 'POST',
          body: {
            name: username, // Map username to name since the frontend only asks for username
            username: username,
            email: email,
            password: password,
            password_confirmation: password,
          }
        })

        const colors = ['#7c3aed', '#6366f1', '#06b6d4', '#10b981', '#f97316', '#ef4444', '#a855f7']
        const randomColor = colors[Math.floor(Math.random() * colors.length)]

        this.user = {
          ...response.user,
          avatarInitial: response.user.username.charAt(0).toUpperCase(),
          avatarColor: randomColor
        }
        this.token = response.token
        this.isAuthenticated = true
        
        if (import.meta.client) {
          localStorage.setItem('queueup_token', this.token as string)
          localStorage.setItem('queueup_user', JSON.stringify(this.user))
        }
        
        this.isLoading = false
        return true
      } catch (err: any) {
        this.error = err.response?._data?.message || err.message || 'Registration failed'
        this.isLoading = false
        return false
      }
    },

    async login(username: string, password: string) {
      this.isLoading = true
      this.error = ''

      try {
        // The API currently accepts email, so we assume username here is the email from the frontend
        // If frontend passes username, we'd need to modify Laravel API to accept either email or username
        const response = await $fetch<any>('http://localhost:8000/api/auth/login', {
          method: 'POST',
          body: {
            email: username, // Frontend form uses "username" field but they type email sometimes
            password: password,
          }
        })
        
        const colors = ['#7c3aed', '#6366f1', '#06b6d4', '#10b981', '#f97316', '#ef4444', '#a855f7']
        const randomColor = colors[Math.floor(Math.random() * colors.length)]

        this.user = {
          ...response.user,
          avatarInitial: response.user.username.charAt(0).toUpperCase(),
          avatarColor: randomColor
        }
        this.token = response.token
        this.isAuthenticated = true
        
        if (import.meta.client) {
          localStorage.setItem('queueup_token', this.token as string)
          localStorage.setItem('queueup_user', JSON.stringify(this.user))
        }
        
        this.isLoading = false
        return true
      } catch (err: any) {
        this.error = err.response?._data?.message || 'Invalid credentials'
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
