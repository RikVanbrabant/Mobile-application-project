import { randomUUID } from 'expo-crypto';
import { create } from 'zustand';
import { pickPhoto, type PhotoSource } from '../services/imagePickerService';
import { deleteReportPhoto, uploadReportPhoto } from '../services/photoService';
import { createReport } from '../services/reportService';
import type { PickedPhoto } from '../types/Photo';
import type { Gender, LastSeenMinutes, NewReport } from '../types/Report';
import type { Town } from '../types/Town';
import { parseAge } from '../utils/reportValidation';

const SEND_ERROR = 'Melding versturen mislukt. Probeer opnieuw.';
const UPLOAD_ERROR = 'Foto uploaden mislukt. Probeer opnieuw of verwijder de foto.';
const PHOTO_PERMISSION_ERROR = "Geef Strandmaatje toegang tot je camera of foto's in de instellingen van je toestel.";

/** What the parent has filled in so far; kept while moving between step 1 and step 2. */
interface ReportDraft {
  childName: string;
  age: string;
  gender: Gender | undefined;
  description: string;
  photo: PickedPhoto | undefined;
  photoError: string | undefined;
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
  /** Opens the camera or the gallery; a chosen photo is kept in the draft (not uploaded yet). */
  choosePhoto: (source: PhotoSource) => Promise<void>;
  removePhoto: () => void;
  setTown: (town: Town) => void;
  setLocationHint: (locationHint: string) => void;
  setMinutesAgo: (minutesAgo: LastSeenMinutes) => void;
  /** Uploads the photo (if any), then sends the report; returns the new report's id, or undefined when it failed. */
  send: (fallbackTown: Town) => Promise<string | undefined>;
  reset: () => void;
}

const EMPTY_DRAFT: ReportDraft = {
  childName: '',
  age: '',
  gender: undefined,
  description: '',
  photo: undefined,
  photoError: undefined,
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

  choosePhoto: async (source) => {
    set({ photoError: undefined });
    try {
      const result = await pickPhoto(source);
      if (result.status === 'picked') set({ photo: result.photo });
      else if (result.status === 'denied') set({ photoError: PHOTO_PERMISSION_ERROR });
      // 'cancelled': the parent closed the camera or gallery, nothing changes
    } catch (error: unknown) {
      console.error('Foto kiezen mislukt:', error);
      set({ photoError: PHOTO_PERMISSION_ERROR });
    }
  },

  removePhoto: () => set({ photo: undefined, photoError: undefined }),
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
    const { childName, gender, description, photo, town, locationHint, minutesAgo } = get();

    // The id is made here, so the photo can be uploaded under the report's name before the report exists
    const id = randomUUID();

    let photoPath: string | undefined;
    if (photo !== undefined) {
      try {
        photoPath = await uploadReportPhoto(id, photo);
      } catch (error: unknown) {
        // Nothing is sent; the entered data and the photo stay
        console.error('Foto uploaden mislukt:', error);
        set({ isSending: false, sendError: UPLOAD_ERROR });
        return undefined;
      }
    }

    const newReport: NewReport = {
      id,
      childName: childName.trim(),
      age,
      gender,
      description: description.trim(),
      town: town ?? fallbackTown,
      locationHint: locationHint.trim(),
      lastSeenAt: new Date(Date.now() - minutesAgo * 60_000),
      photoPath,
    };

    try {
      await createReport(newReport);
      get().reset();
      return id;
    } catch (error: unknown) {
      console.error('Melding versturen mislukt:', error);
      // Do not leave a photo behind without a report
      if (photoPath !== undefined) {
        try {
          await deleteReportPhoto(photoPath);
        } catch (deleteError: unknown) {
          console.error('Foto verwijderen mislukt:', deleteError);
        }
      }
      // The entered data stays, so the parent can simply try again
      set({ isSending: false, sendError: SEND_ERROR });
      return undefined;
    }
  },

  reset: () => set(EMPTY_DRAFT),
}));
