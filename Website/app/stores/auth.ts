import { defineStore } from 'pinia'

export interface AuthUser {
  id: string
  username: string
  email: string
  avatarInitial: string
  avatarColor: string
}

interface RegisteredUser extends AuthUser {
  password: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as AuthUser | null,
    isAuthenticated: false,
    isLoading: false,
    error: '',
    registeredUsers: [] as RegisteredUser[],
  }),

  actions: {
    init() {
      if (import.meta.client) {
        const saved = localStorage.getItem('queueup_user')
        const savedUsers = localStorage.getItem('queueup_registered_users')
        if (saved) {
          try {
            this.user = JSON.parse(saved)
            this.isAuthenticated = true
          } catch {
            localStorage.removeItem('queueup_user')
          }
        }
        if (savedUsers) {
          try {
            this.registeredUsers = JSON.parse(savedUsers)
          } catch {
            localStorage.removeItem('queueup_registered_users')
          }
        }
      }
    },

    async signup(username: string, email: string, password: string) {
      this.isLoading = true
      this.error = ''

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 800))

      // Check if email already exists
      const exists = this.registeredUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      )
      if (exists) {
        this.error = 'An account with this email already exists.'
        this.isLoading = false
        return false
      }

      // Check if username is taken
      const usernameTaken = this.registeredUsers.find(
        (u) => u.username.toLowerCase() === username.toLowerCase()
      )
      if (usernameTaken) {
        this.error = 'This username is already taken.'
        this.isLoading = false
        return false
      }

      const colors = ['#7c3aed', '#6366f1', '#06b6d4', '#10b981', '#f97316', '#ef4444', '#a855f7']
      const randomColor = colors[Math.floor(Math.random() * colors.length)]

      const newUser: RegisteredUser = {
        id: Date.now().toString(),
        username,
        email,
        password,
        avatarInitial: username.charAt(0).toUpperCase(),
        avatarColor: randomColor,
      }

      this.registeredUsers.push(newUser)

      const { password: _, ...userWithoutPassword } = newUser
      this.user = userWithoutPassword
      this.isAuthenticated = true

      if (import.meta.client) {
        localStorage.setItem('queueup_user', JSON.stringify(this.user))
        localStorage.setItem('queueup_registered_users', JSON.stringify(this.registeredUsers))
      }

      this.isLoading = false
      return true
    },

    async login(username: string, password: string) {
      this.isLoading = true
      this.error = ''

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 800))

      const found = this.registeredUsers.find(
        (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password
      )

      if (!found) {
        this.error = 'Invalid username or password.'
        this.isLoading = false
        return false
      }

      const { password: _, ...userWithoutPassword } = found
      this.user = userWithoutPassword
      this.isAuthenticated = true

      if (import.meta.client) {
        localStorage.setItem('queueup_user', JSON.stringify(this.user))
      }

      this.isLoading = false
      return true
    },

    logout() {
      this.user = null
      this.isAuthenticated = false
      this.error = ''
      if (import.meta.client) {
        localStorage.removeItem('queueup_user')
      }
    },

    clearError() {
      this.error = ''
    },
  },
})
