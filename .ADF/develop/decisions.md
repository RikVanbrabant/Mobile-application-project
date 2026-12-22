# Technical decisions

Short records of decisions that shape the code. Do not go against them without asking Rik.

| # | Decision | Why |
| --- | --- | --- |
| 1 | **Supabase** for auth, database, storage and realtime; authorization with **Row Level Security** and the role in `profiles.role` | No own server needed; rules live in the database, so a modified app cannot bypass them |
| 2 | Location **per coastal town**, no live GPS | Privacy, battery, no background location permission; simple matching on one column |
| 3 | **Android only**; develop with Expo Go on the Android emulator, build the `.apk` with **EAS** | Rik works on Windows; iOS needs a paid Apple account; EAS is what the lessons use and needs no local Java/Gradle |
| 4 | Stay on **Expo SDK 52** | An SDK upgrade before the deadline is too risky |
| 5 | **Generated database types** (`src/types/database.ts`), mapped to domain types in services | Everything typed without `as`; a wrong column name is a type error |
| 6 | The database column `municipality` is the type **`Town`** in the code | Shorter and easier to type; the column is not renamed to avoid extra SQL |
| 7 | **Own bottom sheet** on React Native `Modal` (`TownSheet`) | No extra libraries (Reanimated, Gesture Handler); works on web and Android |
| 8 | **No loading spinner**; screens show an empty sand background for the split second they load | Rik's choice for a calm UI |
| 9 | Static web output (`web.output: "static"`); Cypress waits for hydration with `cy.visitApp` | Needed for the PWA on Vercel; tests must not click before React takes over |
| 10 | No `Alert.alert`; confirmations are a `ConfirmCard` on the screen | `Alert.alert` does nothing on the web (PWA and Cypress) |
| 11 | Theme choice is stored on the device (AsyncStorage), not in the profile | It is a preference per device, works before login and needs no database change |