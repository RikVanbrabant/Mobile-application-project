import type { Database } from '../types/database';
import { isGender, isReportStatus, type Report } from '../types/Report';
import { isTown, type Town } from '../types/Town';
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
  };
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
  return data.map(toReport);
}

/** One active report, or undefined when it does not exist or is no longer active (RLS hides it). */
export async function getReportById(id: string): Promise<Report | undefined> {
  const { data, error } = await supabase.from('reports').select('*').eq('id', id).maybeSingle();

  if (error !== null) throw error;
  return data === null ? undefined : toReport(data);
}