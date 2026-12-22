# Styling and style guide


- Styles live **in the component file**, in one `const styles = StyleSheet.create({ … })` **at the bottom** of the file.
- Inline style objects only for values that depend on props or state (e.g. `{ height }`, `{ paddingBottom: insets.bottom }`).
- **Colours only from the active theme:** `const colors = useColors();` and styles built with `useMemo(() => createStyles(colors), [colors])`, `createStyles` at the bottom of the file. Never a hex code outside src/theme/index.ts. Use `surface` for card backgrounds and `onAccent` for text on orange-red or blue. A new colour is first added to both palettes in `src/theme/index.ts` with a clear name.
- **Fonts only via the `Text` primitive** (`heading` and `weight`); never set `fontWeight` or `fontFamily` in components (except inside the primitives).
- Do not add shadows, gradients or animations unless the mockups show them.

## Style guide (`src/theme/index.ts`)

Two palettes with the same keys: `lightColors` and `darkColors` (type `ThemeColors`). `useColors()` returns the active one: the choice "Systeem", "Licht" or "Donker" on the settings screen (F06).

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| `sand` | `#F6F1E7` | `#0F1A28` | Screen background, input background, info tiles |
| `ink` | `#15253A` | `#F1ECE2` | Main text |
| `muted` | `#5B6572` | `#A3ACB8` | Secondary text, inactive menu items |
| `surface` | `#FFFFFF` | `#1B2A3D` | Cards, bottom menu, bottom sheet |
| `onAccent` | `#FFFFFF` | `#FFFFFF` | Text and icons on orange-red or blue backgrounds |
| `alert` | `#C2410C` | `#D9541C` | "Kind vermist melden", "Ik heb dit kind gezien", "MELDING ACTIEF" header, error texts and borders |
| `alertDark` | `#9A330A` | `#F59E6B` | "KIND VERMIST IN …", text in the badge "Vermist" |
| `alertSoft` | `#FBE3D6` | `#4A2414` | Background of the badge "Vermist" |
| `sea` | `#1F5F8B` | `#5FA3D6` | Primary buttons, active menu item, links, check marks |
| `seaSoft` | `#E4EEF5` | `#1E3A52` | "Wijzigen" button, tip block, badge "Bezoeker" |
| `photo` | `#DCCDB0` | `#3A3328` | Small photo placeholder |
| `photoSoft` | `#EFE3CB` | `#2A251D` | Large photo frame |
| `photoBorder` | `#CDBB98` | `#5A4E3A` | Dashed border of the photo frame |
| `line` | `#E6DFD2` | `#2A3A4F` | Border above the menu, dividers, handle of the bottom sheet |
| `overlay` | `rgba(21, 37, 58, 0.4)` | `rgba(0, 0, 0, 0.6)` | Dimmed screen behind a bottom sheet |
| `safe` | `#166534` | `#86EFAC` | Text of the green 'veilig bij de post' card, badge "Redder" |
| `safeSoft` | `#D1FAE5` | `#14532D` | Background of the green 'veilig bij de post' card, badge "Redder" |
| `warning` | `#92400E` | `#FCD34D` | Text of the badge "warning" ("Admin") |
| `warningSoft` | `#FEF3C7` | `#4A3B12` | Background of the badge "warning" ("Admin") |

Fonts: `fonts.heading` = Bricolage Grotesque 800 (screen titles, `xl` buttons); `fonts.body` / `bodyMedium` / `bodyBold` = DM Sans 400/500/700.

## Shapes and spacing

- Radius: cards 20, `md` buttons 14, `lg` buttons 16, `xl` buttons 20, inputs and tiles 12, photo frame 14, badges 999 (pill), bottom sheet top corners 24.
- Screen padding `lg` (20). Between blocks on a screen: `Stack gap="lg"`. Inside a card: `gap="md"`. Label and value: `gap` 2–6.
- Screen layout: content on top, the main action at the bottom in the thumb zone (`Stack flex={1} justify="space-between"`).
