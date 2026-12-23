import { create } from 'zustand';
import {
  closeReport as closeReportService,
  deleteReport as deleteReportService,
  getActiveReports,
  getMyActiveReports,
  getReportById,
} from '../services/reportService';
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
  /** The user's own active reports ("Mijn meldingen"). */
  myReports: Report[];
  myReportsError: string | undefined;
  /** Id of the user whose reports are in myReports, so the screen never shows an empty or someone else's list while loading. */
  myReportsUserId: string | undefined;
  loadMyReports: (userId: string) => Promise<void>;
  /** True while a report is being closed or deleted. */
  isClosing: boolean;
  actionError: string | undefined;
  clearActionError: () => void;
  /** Returns true when the report was closed, so the screen can leave it. */
  closeReport: (report: Report) => Promise<boolean>;
  /** Returns true when the report was deleted, so the screen can leave it. */
  deleteReport: (report: Report) => Promise<boolean>;
}

/** The lists without this report, so a closed or deleted report disappears at once (the screens reload them too). */
function withoutReport(state: ReportState, id: string): Pick<ReportState, 'reports' | 'myReports'> {
  return {
    reports: state.reports.filter((report) => report.id !== id),
    myReports: state.myReports.filter((report) => report.id !== id),
  };
}

export const useReportStore = create<ReportState>((set) => ({
  reports: [],
  isLoading: false,
  error: undefined,
  selectedReport: undefined,
  loadedReportId: undefined,
  reportError: undefined,
  myReports: [],
  myReportsError: undefined,
  myReportsUserId: undefined,
  isClosing: false,
  actionError: undefined,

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

  loadMyReports: async (userId) => {
    set({ myReportsError: undefined });
    try {
      const myReports = await getMyActiveReports(userId);
      set({ myReports, myReportsUserId: userId });
    } catch (error: unknown) {
      console.error('Mijn meldingen laden mislukt:', error);
      set({
        myReports: [],
        myReportsUserId: userId,
        myReportsError: 'Meldingen laden mislukt. Controleer je internetverbinding.',
      });
    }
  },

  clearActionError: () => set({ actionError: undefined }),

  closeReport: async (report) => {
    set({ isClosing: true, actionError: undefined });
    try {
      await closeReportService(report);
      // Also forget it as the open report: the tab navigator keeps the report screen alive in the background
      set((state) => ({ isClosing: false, selectedReport: undefined, ...withoutReport(state, report.id) }));
      return true;
    } catch (error: unknown) {
      console.error('Afsluiten mislukt:', error);
      set({ isClosing: false, actionError: 'Afsluiten mislukt. Probeer opnieuw.' });
      return false;
    }
  },

  deleteReport: async (report) => {
    set({ isClosing: true, actionError: undefined });
    try {
      await deleteReportService(report);
      // Also forget it as the open report: the tab navigator keeps the report screen alive in the background
      set((state) => ({ isClosing: false, selectedReport: undefined, ...withoutReport(state, report.id) }));
      return true;
    } catch (error: unknown) {
      console.error('Verwijderen mislukt:', error);
      set({ isClosing: false, actionError: 'Verwijderen mislukt. Probeer opnieuw.' });
      return false;
    }
  },
}));