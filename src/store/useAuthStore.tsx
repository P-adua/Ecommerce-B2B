import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CompanyUser } from '../types/auth';

interface AuthState {
  user: CompanyUser | null;
  token: string | null;
  isLoginModalOpen: boolean;
  login: (user: CompanyUser, token: string) => void;
  logout: () => void;
  openLoginModal: (isOpen: boolean) => void;
  updateUser: (data: Partial<CompanyUser>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoginModalOpen: false,

      login: (user, token) => set({ user, token, isLoginModalOpen: false }),
      logout: () => set({ user: null, token: null }),
      openLoginModal: (isOpen) => set({ isLoginModalOpen: isOpen }),
      updateUser: (data) =>
        set((state) => (state.user ? { user: { ...state.user, ...data } } : {})),
    }),
    {
      name: 'b2b-auth',
      partialize: (state) => ({ user: state.user, token: state.token }),
    },
  ),
);