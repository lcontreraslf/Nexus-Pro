import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { IEmpleado } from '../types';

interface AuthState {
  isAuthenticated: boolean;
  user: IEmpleado | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  register: (nombre: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,

      login: async (email: string, password: string) => {
        await new Promise((resolve) => setTimeout(resolve, 800));

        const mockUser: IEmpleado = {
          id: 'emp-1',
          nombre: 'Usuario Demo',
          email: email,
          rol: 'admin',
        };

        set({ isAuthenticated: true, user: mockUser });
      },

      loginWithGoogle: async () => {
        await new Promise((resolve) => setTimeout(resolve, 800));

        const mockUser: IEmpleado = {
          id: 'emp-google-1',
          nombre: 'Usuario Google',
          email: 'usuario@gmail.com',
          rol: 'admin',
        };

        set({ isAuthenticated: true, user: mockUser });
      },

      register: async (nombre: string, email: string, password: string) => {
        await new Promise((resolve) => setTimeout(resolve, 800));

        const mockUser: IEmpleado = {
          id: `emp-${Date.now()}`,
          nombre: nombre,
          email: email,
          rol: 'empleado',
        };

        set({ isAuthenticated: true, user: mockUser });
      },

      logout: () => {
        set({ isAuthenticated: false, user: null });
      },
    }),
    {
      name: 'nexus-auth-storage',
    }
  )
);
