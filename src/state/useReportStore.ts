import { create } from 'zustand';
import { getActiveReports } from '../services/reportService';
import type { Report } from '../types/Report';
import type { Town } from '../types/Town';

interface ReportState {
  reports: Report[];
  isLoading: boolean;
  error: string | undefined;
  loadActiveReports: (town: Town) => Promise<void>;
}

export const useReportStore = create<ReportState>((set) => ({
  reports: [],
  isLoading: false,
  error: undefined,

  loadActiveReports: async (town) => {
    set({ isLoading: true, error: undefined });
    try {
      const reports = await getActiveReports(town);
      set({ reports, isLoading: false });
    } catch (error: unknown) {
      console.error('Meldingen laden mislukt:', error);
      set({
        reports: [],
        isLoading: false,
        error: 'Meldingen laden mislukt. Controleer je internetverbinding.',
      });
    }
  },
}));