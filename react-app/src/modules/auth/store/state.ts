import { create } from 'zustand'
import { AuthState } from './types'
import { AUTH_TOKEN } from 'core/constants'

export const useAuthState = create<AuthState>(() => ({
  isAuthenticated: !!localStorage.getItem(AUTH_TOKEN),
}))
