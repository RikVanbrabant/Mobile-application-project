import type { Town } from '../types/Town';
import { supabase } from './supabaseClient';

export async function updateTown(userId: string, town: Town): Promise<void> {
  const { error } = await supabase
    .from('profiles')
    .update({ municipality: town })
    .eq('id', userId);

  if (error !== null) throw error;
}

/** Saves the user's display name (RLS: only their own profile; column grants: only display_name and municipality). */
export async function updateDisplayName(userId: string, name: string): Promise<void> {
  const { error } = await supabase
    .from('profiles')
    .update({ display_name: name.trim() })
    .eq('id', userId);

  if (error !== null) throw error;
}
