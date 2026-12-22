# Supabase and database


- Every table has **Row Level Security**. Every rule from the features file (who may read, insert, update, delete) is a policy; hiding a button is never enough.
- Roles are read in policies from `profiles` (`exists (select 1 from public.profiles where id = auth.uid() and role in ('redder','admin'))`); the app never sends a role.
- Give SQL as a complete script to paste in the Supabase SQL Editor, with a comment per block explaining what it does. Then regenerate `database.ts`.
- Use only the publishable key (`EXPO_PUBLIC_SUPABASE_KEY`); never a service-role key in the app or repository. `.env` is never committed.
- The Supabase URL has no `/rest/v1/` suffix.
- Storage: private bucket `report-photos` (max 5 MB, jpeg/png/webp). Path `{userId}/{reportId}.{jpg|png|webp}`: the first folder must be the uploader's user id (storage policy). The report id is generated in the app with `randomUUID()` from expo-crypto, so the photo is uploaded first and the report is then inserted with that id and `photo_path`. Photos are shown with signed URLs (valid one hour) from `photoService.getPhotoUrls`.
- Realtime subscriptions are created in a service function that returns an unsubscribe function; the store calls it, and the screen cleans it up in its `useEffect` return.
- The static web build runs in Node: never touch `window` or `localStorage` without the `isServer` guard pattern from `supabaseClient.ts`.

- **Naming:** the column `municipality` (in `profiles` and `reports`) is called `town` / `Town` in the app. Services translate it, just like `child_name` → `childName`. The column is not renamed.
- Table `sightings`: reactions on a report. `author_name` is filled by the trigger `before_sighting_insert` from the author's profile, because users cannot read other profiles. RLS: insert only on active reports and `at_post` only for redder/admin; read own, own report, redder of the same town, admin.
- The free Supabase project pauses after a week without use: resume it in the dashboard before testing or a demo.
