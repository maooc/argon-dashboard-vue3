import { create } from 'zustand'
import { DashboardStore } from './types'

export const useDashboardStore = create<DashboardStore>((set) => ({
  welcomeText: 'Welcome to Dashboard! ...',
  isSBPin: true,
  isSBOpen: true,

  setIsSBPin: (value: boolean) => set({ isSBPin: value }),
  setIsSBOpen: (value: boolean) => set({ isSBOpen: value }),
  toggleSBPin: () => set((state) => ({ isSBPin: !state.isSBPin })),
}))
