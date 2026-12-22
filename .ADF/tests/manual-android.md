# Manual checklist: native features on the Android emulator

Cypress cannot drive the camera, the gallery or Android permissions, and cannot be two users at once. Run this checklist on the Android emulator (Expo Go) before every build that is handed in, and again on the installed `.apk`.

## Account

1. Login with Marina works, and she is still logged in after closing and reopening the app.

## F03 Photo

2. "Neem foto": Android asks for camera permission; after "Allow" the emulator camera opens; after taking the photo, the preview is shown in step 1.
3. "Kies uit galerij": the gallery opens; the chosen photo is shown as preview.
4. "Foto verwijderen": the preview disappears and the two buttons are back.
5. Permission refused (deny the camera permission, or remove it in the Android settings): the message "Geef Strandmaatje toegang tot je camera of foto's in de instellingen van je toestel." appears.
6. Send a report with a photo: the photo is shown on the report screen, and in the list on the start screen of that town.
7. In Supabase → Storage → `report-photos` there is a folder with the user's id, containing the photo.

## F05 Active report and found

8. Live reactions: open your report on screen 4 on the emulator (as Marina); in the browser, log in as Jef and send "Kind is bij onze redderspost" on that report. The green card appears on the emulator **without reloading**.
9. The timer in "MELDING ACTIEF · …" counts up every second.
10. After "Ja, gevonden", the photo is gone from Supabase Storage.

## Other

11. "Bel 112" opens the phone app with 112.