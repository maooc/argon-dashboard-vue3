import { create } from 'zustand';

interface GlobalState {
  loading: boolean;
  setLoading: (status: boolean) => void;
}

export const useGlobalStore = create<GlobalState>((set) => ({
  loading: false,
  setLoading: (status) => set({ loading: status }),
}));
