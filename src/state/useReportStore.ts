import { create } from 'zustand';
import { getActiveReports, getReportById } from '../services/reportService';
import type { Report } from '../types/Report';
import type { Town } from '../types/Town';

interface ReportState {
  reports: Report[];
  isLoading: boolean;
  error: string | undefined;
  selectedReport: Report | undefined;
  /** Id of the last report we finished loading (found or not), so the screen knows it is ready. */
  loadedReportId: string | undefined;
  reportError: string | undefined;
  loadActiveReports: (town: Town) => Promise<void>;
  loadReport: (id: string) => Promise<void>;
}

export const useReportStore = create<ReportState>((set) => ({
  reports: [],
  isLoading: false,
  error: undefined,
  selectedReport: undefined,
  loadedReportId: undefined,
  reportError: undefined,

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

  loadReport: async (id) => {
    // Clear the previous report first, so the screen never shows the wrong child
    set({ selectedReport: undefined, loadedReportId: undefined, reportError: undefined });
    try {
      const report = await getReportById(id);
      set({ selectedReport: report, loadedReportId: id });
    } catch (error: unknown) {
      console.error('Melding laden mislukt:', error);
      set({
        loadedReportId: id,
        reportError: 'Melding laden mislukt. Controleer je internetverbinding.',
      });
    }
  },
}));