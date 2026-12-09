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
}