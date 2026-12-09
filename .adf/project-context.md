# Project Context: Strandmaatje

> Maintained by the ADF `context` agent, executed by Claude (Anthropic). Last updated: 2026-12-08.

## 1. Business context

- **Product:** Strandmaatje, a mobile app to report a missing child at the Belgian coast quickly. A report reaches everyone who has set the same coastal municipality. Beachgoers can respond with "Ik heb dit kind gezien".
- **Problem:** in July 2026 the coastal lifeguards registered 466 lost persons, of whom 377 were children aged 0 to 12 (VRT NWS, 3 August 2026). Parents can only search on foot or go to a lifeguard post; people who just saw the child do not know someone is looking for it.
- **Location model:** per municipality, not live GPS. The ten coastal municipalities (west to east): De Panne, Koksijde, Nieuwpoort, Middelkerke, Oostende, Bredene, De Haan, Blankenberge, Brugge (Zeebrugge), Knokke-Heist.
- **Users and roles:**
  - `bezoeker` (visitor): parents, guardians and beachgoers. Default role for every new account.
  - `redder` (lifeguard): can additionally report that a child is safe at their post.
  - `admin`: can additionally close or remove reports (abuse).
  - Roles are assigned in the database by an administrator, never by the user.
- **Personas:** see `README.md` (Sofie, Karim, Mia, Jef).
- **Context:** school project, course Mobile Applications (UCLL). Student: Rik Vanbrabant.
- **Deadlines:** native app (assignment 2) on 31/12/2026; pitch and video on 09/01/2027; exam in January 2027.

## 2. Functional context

- **Delivered in 1.0.0 (PWA, assignment 1):** login, signup (without automatic login), logout, session persistence, roles and municipality per user in the database, start screen and screen "Wat anderen zien" with static data, bottom navigation, installable PWA on Vercel.
- **Scope of 2.0.0 (native app, assignment 2):** the app must work end to end:
  - choose municipality and see only that municipality's reports;
  - report a missing child in two steps (who, where), with an optional photo;
  - "Ik heb dit kind gezien" reactions, and "Kind is bij onze redderspost" for lifeguards;
  - "Melding actief" screen for the reporter, with reactions and "Gevonden";
  - settings screen (name, municipality, role, logout);
  - at least one native feature: camera/photo upload (chosen).
- **Not in scope:** live GPS tracking, biometric login, Bluetooth, contacts/calendar, editing a report after submission ("Aanpassen", decided 2026-12-08).
- **Optional if time allows:** push notifications for new reports in your municipality.
- **Language:** all in-app text is Dutch (Flemish).
- **Design source:** five mockup screens in a Claude Design canvas ("Strandmaatje – Find Lost Children").

## 3. Technical context

### Stack

| Area | Technology |
| --- | --- |
| Framework | Expo SDK 52 (`expo ~52.0.46`), React Native 0.76.9, React 18.3.1, New Architecture enabled |
| Routing | Expo Router v4, typed routes on (`experiments.typedRoutes`) |
| State | Zustand 5 (`src/state`) |
| Language | TypeScript strict |
| Backend | Supabase (`@supabase/supabase-js` ^2.118): Auth, Postgres with RLS; Storage and Realtime planned |
| Session storage | `@react-native-async-storage/async-storage` 1.23.1 |
| Fonts | Bricolage Grotesque 800 (headings), DM Sans 400/500/700 (body) via `@expo-google-fonts/*` |
| Testing | Cypress 13 (web E2E), Storybook 10 (from the boilerplate, not verified) |
| Web hosting | Vercel, static export (`npx expo export -p web`, output `dist/`) |
| Native build | EAS (`eas.json` present: development, preview, production) |

### Structure (UCLL boilerplate, must be kept)

- `app/`: routing only. Screens are composed from components. `(app)/_layout.tsx` is the auth gate (redirects to `/login`).
- `src/components/primitives/`: base components (Text, Stack, Row, Screen, Card, Badge, InputField, Nav, NavItem, Icon, …). All UI is built from these; they may be extended and styled, not replaced.
- `src/components/`: app components (StyledButton, ReportListItem, PhotoPlaceholder, InfoTile, BottomNav, auth/*).
- `src/services/`: all Supabase calls. Components never call services directly.
- `src/state/`: Zustand stores. Components talk to stores, stores talk to services.
- `src/theme/index.ts`: `colors` and `fonts` (style guide).
- `src/types/`: domain types (`User`, `Role`, …).
- New folders are allowed (e.g. `src/utils/`).

### Development conventions (from the lecturer, strict)

1. Keep the boilerplate folder structure.
2. Build all UI with `src/components/primitives`.
3. Everything typed: no `as` assertions (except existing ones in the boilerplate), no `never`; use `undefined` instead of `null` in own code (map Supabase `null` to `undefined` in services).
4. No API calls in components: route → component → store → service → Supabase.
5. State with Zustand.

Further conventions:
- Code, identifiers and code comments in English; UI text in Dutch.
- Input fields use `fontSize` 16 (prevents iOS zoom).
- Versions follow semantic versioning with release notes.

### Backend (Supabase)

- Project `strandmaatje`, region Central EU (Frankfurt), free plan. **Pauses after a week of inactivity**: resume in the dashboard before testing or demos.
- Email confirmation is off.
- Tables:
  - `reports`: `id`, `child_name`, `age` (0–17), `gender` (`meisje`/`jongen`/null), `description`, `municipality` (check: the ten municipalities), `location_hint`, `last_seen_at`, `status` (`active`/`found`), `created_at`, `reporter_id` (default `auth.uid()`). RLS on; select policy "Actieve meldingen lezen" for `authenticated` where `status = 'active'`. No insert/update/delete policies yet.
  - `profiles`: `id` (= `auth.users.id`), `display_name`, `municipality` (default `Koksijde`, check: the ten municipalities), `role` (`admin`/`redder`/`bezoeker`, default `bezoeker`), `created_at`. RLS on; users read and update only their own row; column grants allow updating only `display_name` and `municipality`.
  - Trigger `on_auth_user_created` creates a profile for every new auth user (`handle_new_user`, security definer).
- Test accounts (password documented in README): admin `rik@gmail.com`, redder `jef@gmail.com`, bezoeker `marina@gmail.com`.
- Test data: one active report (Lotte, 6, meisje, Koksijde, "Sint-Idesbald, redderspost 4").
- Environment variables (in `.env`, not committed; same names in Vercel): `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_KEY` (publishable key). The URL is the project URL without `/rest/v1/`.

### Build, run and test

- Web: `npx expo start --web`; deploy: push to `main` (Vercel builds automatically).
- Native development: Android emulator (Android Studio, Pixel 8, API 35) with Expo Go for SDK 52, started via `npx expo start` and `a`. The developer works on Windows (PowerShell, VS Code); no iOS simulator; Expo Go from the App Store does not support SDK 52 on a physical iPhone.
- Native delivery: Android `.apk` via `eas build -p android --profile preview`.
- Testing: step-by-step validation criteria per feature, manual tests on web and Android emulator, Cypress E2E for web.

### Known pitfalls

- After changing `.env`: `npx expo start --clear` and a hard reload.
- The root layout must render `<Slot />` on the first render (do not wait for fonts), otherwise `<Redirect>` crashes.
- After adding a route: restart Expo and "TypeScript: Restart TS Server" (typed routes).
- The static web build renders in Node (no `window`): `supabaseClient` uses an `isServer` guard.
- `npx expo install --fix` keeps Expo packages on SDK 52 versions.
- PowerShell `>` writes UTF-16; use `Out-File -Encoding utf8` when writing generated files.
