# Manual checklist: native features on the Android emulator


Cypress cannot drive the camera, the gallery or Android permissions. Run this checklist on the Android emulator before every build that is handed in:

1. Login with Marina works, and she is still logged in after restarting the app.
2. F03 "Neem foto": the permission question appears; after "Allow" the emulator camera opens; the photo shows as preview and later in the list and on screen 5.
3. F03 "Kies uit galerij": a photo from the gallery is shown as preview.
4. F03 permission refused: the Dutch message about settings appears.
5. F05 "Gevonden": the photo is gone from Supabase Storage afterwards.
6. "Bel 112" opens the phone app with 112.
