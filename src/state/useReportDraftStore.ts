import { create } from 'zustand';
import type { Gender } from '../types/Report';

/** What the parent has filled in so far; kept while moving between step 1 and step 2. */
interface ReportDraft {
  childName: string;
  age: string;
  gender: Gender | undefined;
  description: string;
}

interface ReportDraftState extends ReportDraft {
  setChildName: (childName: string) => void;
  setAge: (age: string) => void;
  setGender: (gender: Gender | undefined) => void;
  setDescription: (description: string) => void;
  reset: () => void;
}

const EMPTY_DRAFT: ReportDraft = {
  childName: '',
  age: '',
  gender: undefined,
  description: '',
};

export const useReportDraftStore = create<ReportDraftState>((set) => ({
  ...EMPTY_DRAFT,
  setChildName: (childName) => set({ childName }),
  setAge: (age) => set({ age }),
  setGender: (gender) => set({ gender }),
  setDescription: (description) => set({ description }),
  reset: () => set(EMPTY_DRAFT),
}));