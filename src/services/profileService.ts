import type { Town } from '../types/Town';
import { supabase } from './supabaseClient';

export async function updateTown(userId: string, town: Town): Promise<void> {
  const { error } = await supabase
    .from('profiles')
    .update({ municipality: town })
    .eq('id', userId);

  if (error !== null) throw error;
}