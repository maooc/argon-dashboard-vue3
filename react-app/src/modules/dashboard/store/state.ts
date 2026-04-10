import { create } from 'zustand'
import { DashboardState } from './types'

export const useDashboardState = create<DashboardState>(() => ({
  welcomeText: 'Welcome to Dashboard! ...',
  isSBPin: true,
  isSBOpen: true,
}))
