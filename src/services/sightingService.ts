import type { Database } from '../types/database';
import { isSightingKind, type NewSighting, type Sighting } from '../types/Sighting';
import { supabase } from './supabaseClient';

type SightingRow = Database['public']['Tables']['sightings']['Row'];

/** Maps a database row (snake_case, null) to the Sighting the app uses (camelCase, undefined). */
function toSighting(row: SightingRow): Sighting {
  // The database only allows valid kinds (check constraint); this guard proves it to TypeScript
  if (!isSightingKind(row.kind)) throw new Error(`Unknown sighting kind: ${row.kind}`);

  return {
    id: row.id,
    reportId: row.report_id,
    authorId: row.author_id,
    authorName: row.author_name,
    kind: row.kind,
    message: row.message,
    postName: row.post_name ?? undefined,
    createdAt: new Date(row.created_at),
  };
}

/** The reactions on one report, newest first. RLS decides which ones this user may see. */
export async function getSightings(reportId: string): Promise<Sighting[]> {
  const { data, error } = await supabase
    .from('sightings')
    .select('*')
    .eq('report_id', reportId)
    .order('created_at', { ascending: false });

  if (error !== null) throw error;
  return data.map(toSighting);
}

/**
 * Creates a reaction.
 * author_id and author_name are not sent: the database fills them in (auth.uid() and the
 * trigger before_sighting_insert), and the RLS policy "Reactie plaatsen" checks the rest.
 */
export async function createSighting(input: NewSighting): Promise<void> {
  const { error } = await supabase.from('sightings').insert({
    report_id: input.reportId,
    kind: input.kind,
    message: input.message.trim(),
    post_name: input.postName?.trim() ?? null,
  });

  if (error !== null) throw error;
}
