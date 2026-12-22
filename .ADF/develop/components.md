# Components

## Always build from the primitives

| Primitive | Use for | Important props |
| --- | --- | --- |
| `Text` | All text | `size` `sm` 12/16, `md` 14/20, `lg` 17/24, `xl` 28/32; `weight` `normal`/`medium`/`bold`; `heading` (Bricolage Grotesque); `color`; `align`; `numberOfLines` |
| `Stack` | Vertical layout | `gap` `sm` 10, `md` 14, `lg` 16; `padding` `sm` 10, `md` 14, `lg` 20; `flex`; `justify`; `align` |
| `Row` | Horizontal layout | `gap`; `align` (default `center`); `justify`; `wrap` |
| `Screen` | Root of every screen | Sand background, scrollable; `padding` `sm` 8, `md` 16, `lg` 20 (screens use `lg`) |
| `Card` | White blocks | Radius 20, padding 14, optional `onPress` |
| `Badge` | Status labels | `variant` `default`, `success`, `warning`, `error` ("Vermist" = `error`) |
| `InputField` | Text input | `label`, `error`, `placeholder`, `keyboardType` (`default`, `email-address`, `number-pad`), `autoCapitalize`, `secureTextEntry`, `multiline` (taller field for longer text), `testID`; height 48 (multiline 96), radius 12, **fontSize 16** |
| `Nav`, `NavItem` | Bottom menu | Active item in `sea`, others `muted` |
| `Icon` | Ionicons | `name: IoniconsName`, `size`, `color` |

Never use React Native's `Text` or `TextInput` directly in screens or app components; use the primitives. `View`, `Pressable`, `Modal` and `Image` may be used inside components for structure.

## Existing app components (reuse, do not duplicate)

- `StyledButton`: variants `alert` (orange-red: "Kind vermist melden", "Ik heb dit kind gezien"), `primary` (sea blue: main action, "{naam} is gevonden"), `soft` (seaSoft with sea text: "Wijzigen"), `secondary` (2 px ink border), `ghost` (text only, muted: "Sluiten", "Annuleren"); sizes `md` 48, `lg` 60, `xl` 80 (xl uses the heading font); `subtitle`, `isLoading`, `testID`.
- `ReportListItem`: card with a 56×56 photo (the child's photo when `photoUrl` is given, otherwise the placeholder), title, subtitle, badge "Vermist".
- `ReportDetailsCard`: photo, name and age, description, tiles "Waar" and "Laatst gezien" of one report (screens 4 and 5).
- `TownSheet`: the list of the ten towns that slides up from the bottom (React Native `Modal`); used on the start screen, in step 2 of reporting and in settings.
- `ChoiceChips`: a row of buttons where one option can be chosen ("Meisje" / "Jongen", "Net nu" … "1 uur geleden"); chosen = `sea` background with white text; optional: tapping the chosen one again clears it.
- `SelectField`: looks like an `InputField` but opens a picker when tapped (label, value, chevron icon); used for "Kustgemeente" in step 2 of reporting.
- `PhotoPlaceholder`: striped frame, default height 200.
- `PhotoPicker`: "Foto (niet verplicht)" with "Kies uit galerij" and "Neem foto", or the preview with "Foto verwijderen" (step 1 of reporting).
- `InfoTile`: sand tile with label and bold value ("Waar", "Laatst gezien").
- `BottomNav`: tabs Start, Meldingen (Mijn meldingen) and Instellingen; respects safe-area insets.
- `RoleBadge`: role as a badge: Bezoeker, Redder, Admin.
- `SightingForm`: inline form in a card with one field, "Versturen" and "Annuleren" (reactions on screen 5).
- `SightingList`: "Reacties" (optional `title`, e.g. "Reacties van anderen" on screen 4): green cards for "veilig bij de post" first, then the "gezien" reactions; "Nog geen reacties." when empty (screens 4 and 5).
- `SightingActions`: the reaction buttons of screen 5 ("Ik heb dit kind gezien", for redder/admin also "Kind is bij onze redderspost"), or the one open `SightingForm`, and the thank-you text after sending.
- `ConfirmCard`: confirmation shown on the screen instead of Alert, e.g. "Gevonden" and "Melding verwijderen".
- `ActiveReportHeader`: orange-red header of screen 4 with the running timer.
- `TipBlock`: light blue tip.
- `ActiveReportView`: screen 4 "Melding actief" (header, report card, "Reacties van anderen", tip, "{naam} is gevonden", "Bel 112", "Sluiten"); receives everything via props.
- `ReportActions`: "Kind gevonden" (redder of the town, admin) and "Melding verwijderen" (admin) on screen 5.
- `auth/AuthLayout`, `auth/LoginForm`, `auth/SignupForm`.

## New components

- Create a new component when a piece of UI is used twice or makes a screen file longer than about 80 lines.
- A component receives data and callbacks via props; it does not read stores unless it is a screen-level container (like `BottomNav`). The only exception: every component may call `useColors()` for the active theme; that hook is the only store a presentational component may read.
- Every interactive element that a test needs gets a `testID` in kebab-case (`town-change-button`, `town-option-oostende`). On the web it becomes `data-testid`.
- Accessibility: `accessibilityRole` on every `Pressable` (`button`, `link`, `tab`, `radio`), `aria-checked` for the chosen option of a choice (React Native Web ignores `accessibilityState`), `accessibilityLabel` when there is no visible text.
- Touch targets are at least 44 px high; list options and buttons 48 px.