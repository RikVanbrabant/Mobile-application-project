# F03: Photo of the child (native feature)

**Status:** In progress

This is the native feature of assignment 2: the app uses the phone's **camera** and **photo gallery** (`expo-image-picker`). A photo helps beachgoers (persona Mia) recognise the child fast. The photo is optional, so a panicking parent is never slowed down.

## In step 1 "Wie?"

- Below "Kleding en uiterlijk": the label "Foto (niet verplicht)" with two buttons "Kies uit galerij" and "Neem foto".
- The first time, Android asks for permission to use the camera or the photos.
- Permission refused: "Geef Strandmaatje toegang tot je camera of foto's in de instellingen van je toestel."
- After choosing or taking a photo: a preview of the photo, with the button "Foto verwijderen" (back to the two buttons).
- The photo stays when going to step 2 and back, and is cleared by "Annuleren".

## When sending (step 2 "Melding versturen")

- First the photo is uploaded, then the report is saved together with the photo.
- Upload failed: nothing is sent, and step 2 shows "Foto uploaden mislukt. Probeer opnieuw of verwijder de foto." The entered data and the photo stay.

## Showing the photo

- The photo replaces the placeholder in the list on the start screen (F01) and in the card on screens 4 and 5.
- Without a photo, the placeholders stay as they are.

## Privacy (enforced in Supabase)

- Photos are stored in a **private** storage bucket `report-photos`: only logged-in users can see them, through links that expire after one hour.
- A user can only upload into their own folder (`{userId}/...`).
- **When the child is found, the photo is deleted** (F05). The reporter, a redder or an admin may delete it.