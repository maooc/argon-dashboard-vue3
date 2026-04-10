import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AUTH_TOKEN } from '../../../core/constants';

export interface ILogin {
  email: string;
  password: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: any;
  actLogin: (data: ILogin) => Promise<void>;
  actLogout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: !!localStorage.getItem(AUTH_TOKEN),
      user: null,
      actLogin: async (_: ILogin) => {
        localStorage.setItem(AUTH_TOKEN, 'user');
        set({ isAuthenticated: true });
        window.location.href = '/';
      },
      actLogout: () => {
        localStorage.removeItem(AUTH_TOKEN);
        set({ isAuthenticated: false, user: null });
        window.location.href = '/login';
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
