import type { Database } from '../types/database';
import { isGender, isReportStatus, type NewReport, type Report } from '../types/Report';
import { isTown, type Town } from '../types/Town';
import { deleteReportPhoto, getPhotoUrls } from './photoService';
import { supabase } from './supabaseClient';

type ReportRow = Database['public']['Tables']['reports']['Row'];

/** Maps a database row (snake_case, null) to the Report the app uses (camelCase, undefined). */
function toReport(row: ReportRow): Report {
  // The database only allows valid values (check constraints); these guards prove it to TypeScript
  if (!isTown(row.municipality)) throw new Error(`Unknown town: ${row.municipality}`);
  if (!isReportStatus(row.status)) throw new Error(`Unknown report status: ${row.status}`);

  return {
    id: row.id,
    childName: row.child_name,
    age: row.age,
    gender: isGender(row.gender) ? row.gender : undefined,
    description: row.description,
    town: row.municipality,
    locationHint: row.location_hint,
    lastSeenAt: new Date(row.last_seen_at),
    status: row.status,
    reporterId: row.reporter_id ?? undefined,
    createdAt: new Date(row.created_at),
    photoPath: row.photo_path ?? undefined,
    photoUrl: undefined,
  };
}

/** Fills in photoUrl with a signed URL for every report that has a photo. */
async function withPhotoUrls(reports: Report[]): Promise<Report[]> {
  const paths = reports.flatMap((report) => (report.photoPath === undefined ? [] : [report.photoPath]));
  try {
    const urls = await getPhotoUrls(paths);
    return reports.map((report) => ({
      ...report,
      photoUrl: report.photoPath === undefined ? undefined : urls.get(report.photoPath),
    }));
  } catch (error: unknown) {
    // A photo is optional: the reports must still show without it
    console.error('Foto-links maken mislukt:', error);
    return reports;
  }
}

/** Active reports of one town, newest first. */
export async function getActiveReports(town: Town): Promise<Report[]> {
  const { data, error } = await supabase
    .from('reports')
    .select('*')
    .eq('municipality', town)
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  if (error !== null) throw error;
  return withPhotoUrls(data.map(toReport));
}

/**
 * One active report, or undefined when it does not exist or is no longer active.
 * Filters on status itself: whoever closed a report may still be allowed to read it (RLS), but it is not active.
 */
export async function getReportById(id: string): Promise<Report | undefined> {
  const { data, error } = await supabase
    .from('reports')
    .select('*')
    .eq('id', id)
    .eq('status', 'active')
    .maybeSingle();

  if (error !== null) throw error;
  if (data === null) return undefined;
  const [report] = await withPhotoUrls([toReport(data)]);
  return report;
}

/**
 * Creates a report and returns it as stored.
 * reporter_id and status are not sent: the database fills them in (auth.uid() and 'active')
 * and the RLS policy "Melding maken" checks them.
 */
export async function createReport(input: NewReport): Promise<Report> {
  const { data, error } = await supabase
    .from('reports')
    .insert({
      id: input.id,
      child_name: input.childName,
      age: input.age,
      gender: input.gender ?? null,
      description: input.description,
      municipality: input.town,
      location_hint: input.locationHint,
      last_seen_at: input.lastSeenAt.toISOString(),
      photo_path: input.photoPath ?? null,
    })
    .select('*')
    .single();

  if (error !== null) throw error;
  const [report] = await withPhotoUrls([toReport(data)]);
  return report;
}

/** The user's own active reports, newest first ("Mijn meldingen"). */
export async function getMyActiveReports(userId: string): Promise<Report[]> {
  const { data, error } = await supabase
    .from('reports')
    .select('*')
    .eq('reporter_id', userId)
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  if (error !== null) throw error;
  return withPhotoUrls(data.map(toReport));
}

/** Deletes the photo of a report; a failure is logged but does not stop closing or deleting the report. */
async function removePhotoOf(report: Report): Promise<void> {
  if (report.photoPath === undefined) return;
  try {
    await deleteReportPhoto(report.photoPath);
  } catch (error: unknown) {
    console.error('Foto verwijderen mislukt:', error);
  }
}

/**
 * Closes a report ("Gevonden"): deletes its photo and sets the status to found.
 * The RLS policy "Melding afsluiten" decides who may do this (reporter, redder of the town, admin).
 * No .select() afterwards: a found report is no longer readable, so it would return nothing.
 * RLS does not give an error when it refuses a row, it changes 0 rows: the count shows that.
 */
export async function closeReport(report: Report): Promise<void> {
  await removePhotoOf(report);
  const { error, count } = await supabase
    .from('reports')
    .update({ status: 'found', photo_path: null }, { count: 'exact' })
    .eq('id', report.id);

  if (error !== null) throw error;
  if (count === 0) throw new Error(`Report ${report.id} was not closed (not allowed or already closed)`);
}

/** Deletes a report (abuse) with its photo; its reactions are deleted by the database (cascade). Admin only (RLS). */
export async function deleteReport(report: Report): Promise<void> {
  await removePhotoOf(report);
  const { error, count } = await supabase.from('reports').delete({ count: 'exact' }).eq('id', report.id);

  if (error !== null) throw error;
  if (count === 0) throw new Error(`Report ${report.id} was not deleted (not allowed or already gone)`);
}
