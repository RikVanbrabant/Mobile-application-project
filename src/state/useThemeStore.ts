import { create } from 'zustand';
import { loadThemePreference, saveThemePreference } from '../services/settingsService';
import type { ThemePreference } from '../theme';

interface ThemeState {
  preference: ThemePreference;
  /** False until the stored choice is read, so the first render matches the static web HTML (light). */
  isLoaded: boolean;
  loadPreference: () => Promise<void>;
  setPreference: (preference: ThemePreference) => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set) => ({
  preference: 'system',
  isLoaded: false,

  loadPreference: async () => {
    try {
      const preference = await loadThemePreference();
      set({ preference, isLoaded: true });
    } catch (error: unknown) {
      console.error('Thema laden mislukt:', error);
      set({ preference: 'system', isLoaded: true });
    }
  },

  setPreference: async (preference) => {
    // Switch right away; saving happens in the background
    set({ preference, isLoaded: true });
    try {
      await saveThemePreference(preference);
    } catch (error: unknown) {
      console.error('Thema opslaan mislukt:', error);
    }
  },
}));
