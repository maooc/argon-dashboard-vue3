import { create } from 'zustand'
import { AUTH_TOKEN } from 'core/constants'
import { AuthStore, ILogin } from './types'

export const useAuthStore = create<AuthStore>((set) => ({
  isAuthenticated: !!localStorage.getItem(AUTH_TOKEN),
  user: undefined,

  actLogin: async (_: ILogin) => {
    localStorage.setItem(AUTH_TOKEN, 'user')
    set({ isAuthenticated: true })
    window.location.href = '/'
  },

  actLogout: () => {
    localStorage.removeItem(AUTH_TOKEN)
    set({ isAuthenticated: false })
    window.location.href = '/login'
  },
}))
