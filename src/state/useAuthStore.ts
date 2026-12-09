import { create } from 'zustand';
import {
  getCurrentUser,
  login as loginService,
  logout as logoutService,
  signup as signupService,
} from '../services/authService';
import { updateTown } from '../services/profileService';
import type { Town } from '../types/Town';
import type { User } from '../types/User';

interface AuthState {
  user: User | undefined;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitializing: boolean;
  townError: string | undefined;
  initialize: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  changeTown: (town: Town) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: undefined,
  isAuthenticated: false,
  isLoading: false,
  isInitializing: true,
  townError: undefined,

  initialize: async () => {
    try {
      const user = await getCurrentUser();
      set({ user, isAuthenticated: user !== undefined, isInitializing: false });
    } catch (error: unknown) {
      console.error('Sessie controleren mislukt:', error);
      set({ user: undefined, isAuthenticated: false, isInitializing: false });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const user = await loginService(email, password);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  signup: async (name, email, password) => {
    set({ isLoading: true });
    try {
      await signupService(name, email, password);
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    try {
      await logoutService();
    } finally {
      set({ user: undefined, isAuthenticated: false });
    }
  },

  changeTown: async (town) => {
    const { user } = get();
    // Nothing to save when the user picks the town they already have
    if (user === undefined || user.town === town) return;

    set({ townError: undefined });
    try {
      await updateTown(user.id, town);
      set({ user: { ...user, town } });
    } catch (error: unknown) {
      console.error('Gemeente wijzigen mislukt:', error);
      set({ townError: 'Gemeente wijzigen mislukt. Probeer opnieuw.' });
    }
  },
}));