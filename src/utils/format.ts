import type { Gender, Report } from '../types/Report';

/** "14:32" */
export function formatTime(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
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