import { create } from 'zustand';
import { createReport } from '../services/reportService';
import type { Gender, LastSeenMinutes, NewReport } from '../types/Report';
import type { Town } from '../types/Town';
import { parseAge } from '../utils/reportValidation';

const SEND_ERROR = 'Melding versturen mislukt. Probeer opnieuw.';

/** What the parent has filled in so far; kept while moving between step 1 and step 2. */
interface ReportDraft {
  childName: string;
  age: string;
  gender: Gender | undefined;
  description: string;
  /** Undefined means: use the user's own town. */
  town: Town | undefined;
  locationHint: string;
  minutesAgo: LastSeenMinutes;
  isSending: boolean;
  sendError: string | undefined;
}

interface ReportDraftState extends ReportDraft {
  setChildName: (childName: string) => void;
  setAge: (age: string) => void;
  setGender: (gender: Gender | undefined) => void;
  setDescription: (description: string) => void;
  setTown: (town: Town) => void;
  setLocationHint: (locationHint: string) => void;
  setMinutesAgo: (minutesAgo: LastSeenMinutes) => void;
  /** Sends the report; returns the new report's id, or undefined when sending failed. */
  send: (fallbackTown: Town) => Promise<string | undefined>;
  reset: () => void;
}

const EMPTY_DRAFT: ReportDraft = {
  childName: '',
  age: '',
  gender: undefined,
  description: '',
  town: undefined,
  locationHint: '',
  minutesAgo: 0,
  isSending: false,
  sendError: undefined,
};

export const useReportDraftStore = create<ReportDraftState>((set, get) => ({
  ...EMPTY_DRAFT,
  setChildName: (childName) => set({ childName }),
  setAge: (age) => set({ age }),
  setGender: (gender) => set({ gender }),
  setDescription: (description) => set({ description }),
  setTown: (town) => set({ town }),
  setLocationHint: (locationHint) => set({ locationHint }),
  setMinutesAgo: (minutesAgo) => set({ minutesAgo }),

  send: async (fallbackTown) => {
    // Step 1 already checked the age; this check turns the text into a number for TypeScript
    const age = parseAge(get().age);
    if (age === undefined) {
      set({ sendError: SEND_ERROR });
      return undefined;
    }

    set({ isSending: true, sendError: undefined });
    const { childName, gender, description, town, locationHint, minutesAgo } = get();
    const newReport: NewReport = {
      childName: childName.trim(),
      age,
      gender,
      description: description.trim(),
      town: town ?? fallbackTown,
      locationHint: locationHint.trim(),
      lastSeenAt: new Date(Date.now() - minutesAgo * 60_000),
    };

    try {
      const report = await createReport(newReport);
      get().reset();
      return report.id;
    } catch (error: unknown) {
      // The entered data stays, so the parent can simply try again
      console.error('Melding versturen mislukt:', error);
      set({ isSending: false, sendError: SEND_ERROR });
      return undefined;
    }
  },

  reset: () => set(EMPTY_DRAFT),
}));
