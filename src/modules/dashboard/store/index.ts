import { create } from 'zustand';

interface DashboardState {
  welcomeText: string;
  isSBPin: boolean;
  isSBOpen: boolean;
  setWelcomeText: (value: string) => void;
  setIsSBPin: (value: boolean) => void;
  setIsSBOpen: (value: boolean) => void;
  toggleMenu: () => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  welcomeText: 'Welcome to Dashboard! ...',
  isSBPin: true,
  isSBOpen: true,
  setWelcomeText: (value) => set({ welcomeText: value }),
  setIsSBPin: (value) => set({ isSBPin: value }),
  setIsSBOpen: (value) => set({ isSBOpen: value }),
  toggleMenu: () => {
    const { isSBPin, isSBOpen, setIsSBPin, setIsSBOpen } = get();
    if (window.innerWidth < 1024) {
      setIsSBOpen(!isSBOpen);
    } else {
      setIsSBPin(!isSBPin);
    }
  },
}));
