import type { PickedPhoto } from '../types/Photo';
import { supabase } from './supabaseClient';

const BUCKET = 'report-photos';

/** 'image/png' → 'png', 'image/webp' → 'webp', anything else → 'jpg'. */
function toExtension(mimeType: string): string {
  if (mimeType === 'image/png') return 'png';
  if (mimeType === 'image/webp') return 'webp';
  return 'jpg';
}

/** Uploads the photo of a report and returns its path in the bucket. */
export async function uploadReportPhoto(reportId: string, photo: PickedPhoto): Promise<string> {
  const { data: sessionData } = await supabase.auth.getSession();
  const session = sessionData.session;
  if (session === null) throw new Error('Not logged in');

  // The first folder must be the uploader's own user id: the storage policy checks it,
  // so nobody can upload into (or overwrite photos in) someone else's folder.
  const path = `${session.user.id}/${reportId}.${toExtension(photo.mimeType)}`;

  // Works for both a file:// uri (Android) and a blob: uri (web)
  const body = await fetch(photo.uri).then((response) => response.arrayBuffer());

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, body, { contentType: photo.mimeType, upsert: false });

  if (error !== null) throw error;
  return path;
}

/** Signed URLs (valid one hour) for the given paths: path → URL. */
export async function getPhotoUrls(paths: string[]): Promise<Map<string, string>> {
  const urls = new Map<string, string>();
  if (paths.length === 0) return urls;

  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrls(paths, 3600);
  if (error !== null) throw error;

  for (const entry of data) {
    if (entry.path !== null && entry.signedUrl !== null) urls.set(entry.path, entry.signedUrl);
  }
  return urls;
}

/** Deletes the photo of a report (used when sending fails, and by F05 when the child is found). */
export async function deleteReportPhoto(path: string): Promise<void> {
  const { error } = await supabase.storage.from(BUCKET).remove([path]);
  if (error !== null) throw error;
}
