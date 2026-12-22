import { create } from 'zustand';
import { createSighting, getSightings } from '../services/sightingService';
import type { NewSighting, Sighting } from '../types/Sighting';

interface SightingState {
  sightings: Sighting[];
  loadError: string | undefined;
  isSending: boolean;
  sendError: string | undefined;
  loadSightings: (reportId: string) => Promise<void>;
  /** Returns true when the reaction was saved, so the screen can close the form. */
  sendSighting: (input: NewSighting) => Promise<boolean>;
  clearSendError: () => void;
}

export const useSightingStore = create<SightingState>((set) => ({
  sightings: [],
  loadError: undefined,
  isSending: false,
  sendError: undefined,

  loadSightings: async (reportId) => {
    set({ loadError: undefined });
    try {
      const sightings = await getSightings(reportId);
      set({ sightings });
    } catch (error: unknown) {
      console.error('Reacties laden mislukt:', error);
      set({ sightings: [], loadError: 'Reacties laden mislukt.' });
    }
  },

  sendSighting: async (input) => {
    set({ isSending: true, sendError: undefined });
    try {
      await createSighting(input);
      set({ isSending: false });
      return true;
    } catch (error: unknown) {
      console.error('Reactie versturen mislukt:', error);
      set({ isSending: false, sendError: 'Reactie versturen mislukt. Probeer opnieuw.' });
      return false;
    }
  },

  clearSendError: () => set({ sendError: undefined }),
}));
