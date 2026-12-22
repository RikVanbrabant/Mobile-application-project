import type { Town } from './Town';

export const GENDERS = ['meisje', 'jongen'] as const;

export type Gender = (typeof GENDERS)[number];

export function isGender(value: unknown): value is Gender {
  return GENDERS.some((gender) => gender === value);
}

export const REPORT_STATUSES = ['active', 'found'] as const;

export type ReportStatus = (typeof REPORT_STATUSES)[number];

export function isReportStatus(value: unknown): value is ReportStatus {
  return REPORT_STATUSES.some((status) => status === value);
}

/** A missing child, as the app uses it (mapped from the `reports` table). */
export interface Report {
  id: string;
  childName: string;
  age: number;
  gender: Gender | undefined;
  description: string;
  town: Town;
  locationHint: string;
  lastSeenAt: Date;
  status: ReportStatus;
  reporterId: string | undefined;
  createdAt: Date;
  /** Path of the photo in the storage bucket `report-photos`. */
  photoPath: string | undefined;
  /** Signed URL to show the photo (valid one hour). */
  photoUrl: string | undefined;
}

/** The choices for "Laatst gezien": how many minutes ago the child was last seen. */
export const LAST_SEEN_MINUTES = [0, 5, 15, 30, 60] as const;

export type LastSeenMinutes = (typeof LAST_SEEN_MINUTES)[number];

/** What the app sends to create a report; the database fills in reporter, status and created_at. */
export interface NewReport {
  /** Generated in the app, so the photo can be named after the report before it is inserted. */
  id: string;
  childName: string;
  age: number;
  gender: Gender | undefined;
  description: string;
  town: Town;
  locationHint: string;
  lastSeenAt: Date;
  photoPath: string | undefined;
}
