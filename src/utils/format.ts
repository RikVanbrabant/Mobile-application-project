import type { Gender, LastSeenMinutes, Report } from '../types/Report';

/** "14:32" */
export function formatTime(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

/** Time since a report was made: "02:14" below one hour, "1:02:14" from one hour on. */
export function formatElapsed(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = String(Math.floor((safeSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(safeSeconds % 60).padStart(2, '0');
  return hours > 0 ? `${hours}:${minutes}:${seconds}` : `${minutes}:${seconds}`;
}

/** "Meisje", "Jongen" or "Kind" when the gender is unknown. */
export function formatGenderLabel(gender: Gender | undefined): string {
  if (gender === 'meisje') return 'Meisje';
  if (gender === 'jongen') return 'Jongen';
  return 'Kind';
}

/** List title, e.g. "Meisje, 6 jaar". */
export function formatReportTitle(report: Report): string {
  return `${formatGenderLabel(report.gender)}, ${report.age} jaar`;
}

/** List subtitle, e.g. "Sint-Idesbald, redderspost 4 · laatst gezien 14:32". */
export function formatReportSubtitle(report: Report): string {
  return `${report.locationHint} · laatst gezien ${formatTime(report.lastSeenAt)}`;
}

/** Screen 5 title: "Heb je dit meisje gezien?", "Heb je deze jongen gezien?" or "Heb je dit kind gezien?". */
export function formatSeenQuestion(gender: Gender | undefined): string {
  if (gender === 'meisje') return 'Heb je dit meisje gezien?';
  if (gender === 'jongen') return 'Heb je deze jongen gezien?';
  return 'Heb je dit kind gezien?';
}

/** Label of a "Laatst gezien" choice: "Net nu", "5 min", "15 min", "30 min" or "1 uur geleden". */
export function formatLastSeenOption(minutes: LastSeenMinutes): string {
  if (minutes === 0) return 'Net nu';
  if (minutes === 60) return '1 uur geleden';
  return `${minutes} min`;
}