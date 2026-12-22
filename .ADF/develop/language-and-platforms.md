# Language, texts and platforms

## Language and texts

- Code, identifiers, comments, commit messages: **English**.
- All text the user sees: **Dutch (Flemish)**, short and simple (persona Karim), exactly as written in the features file.
- Error messages: one sentence saying what went wrong and what to do ("Melding versturen mislukt. Probeer opnieuw.").


## Platforms

- Everything must work on **web (PWA)** and **Android**. There is no iOS build.
- Development: Android emulator (from Android Studio) with Expo Go for SDK 52 (`npx expo start`, then `a`).
- Builds: **EAS** in the cloud, as in the lessons: `eas build -p android --profile preview` gives an `.apk` (the `preview` profile has `"buildType": "apk"`) and uses the EAS environment `preview`. The `.env` file is not uploaded to EAS, so `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` are stored in that `preview` environment (set with `eas env:create`).
- Native-only APIs (camera, image picker) are wrapped in a service or component that also behaves sensibly on the web.
- Native APIs are wrapped in a service: the camera and the gallery only through `src/services/imagePickerService.ts` (expo-image-picker). Permission texts are set in `app.json` (plugin `expo-image-picker`).
- Permissions and native config go in `app.json` (`plugins`, `android.permissions`); a change there requires a new build for the `.apk`.
