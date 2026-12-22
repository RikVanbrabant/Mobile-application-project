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

// Every subscription gets its own channel name: a channel that is still leaving keeps its
// name for a moment, and reusing that name would return the old channel instead of a new one.
let channelCount = 0;

/**
 * Calls onInsert for every new reaction on this report, live (Supabase Realtime).
 * RLS still decides which events this user receives: only reactions they may read.
 * Returns the function that stops listening.
 */
export function subscribeToSightings(reportId: string, onInsert: () => void): () => void {
  channelCount += 1;
  const channel = supabase
    .channel(`sightings-${reportId}-${channelCount}`)
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'sightings', filter: `report_id=eq.${reportId}` },
      () => onInsert(),
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}
