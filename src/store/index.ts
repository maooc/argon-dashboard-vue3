import { useDashboardStore } from 'modules/dashboard/store'
import { useAuthStore } from 'modules/auth/store'
import { create } from 'zustand'

interface GlobalState {
  loading: boolean
  actLoading: (status: boolean) => void
}

export const useGlobalStore = create<GlobalState>((set) => ({
  loading: false,
  actLoading: (status: boolean) => set({ loading: status }),
}))

const useStore = () => ({
  dashboard: useDashboardStore(),
  auth: useAuthStore(),
  global: useGlobalStore(),
})

export default useStore
