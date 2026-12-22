# Styling and style guide


- Styles live **in the component file**, in one `const styles = StyleSheet.create({ … })` **at the bottom** of the file.
- Inline style objects only for values that depend on props or state (e.g. `{ height }`, `{ paddingBottom: insets.bottom }`).
- **Colours only from `colors`** in `src/theme`; never write a hex code in a component. A new colour is first added to `src/theme/index.ts` with a clear name.
- **Fonts only via the `Text` primitive** (`heading` and `weight`); never set `fontWeight` or `fontFamily` in components (except inside the primitives).
- Do not add shadows, gradients or animations unless the mockups show them.

## Style guide (`src/theme/index.ts`)

| Name | Hex | Use |
| --- | --- | --- |
| `sand` | `#F6F1E7` | Screen background, input background, info tiles |
| `ink` | `#15253A` | Main text |
| `muted` | `#5B6572` | Secondary text, inactive menu items |
| `white` | `#FFFFFF` | Cards, bottom menu, bottom sheet |
| `alert` | `#C2410C` | "Kind vermist melden", "Ik heb dit kind gezien", "MELDING ACTIEF" header, error texts and borders |
| `alertDark` | `#9A330A` | "KIND VERMIST IN …", text in the badge "Vermist" |
| `alertSoft` | `#FBE3D6` | Background of the badge "Vermist" |
| `sea` | `#1F5F8B` | Primary buttons, active menu item, links, check marks |
| `seaSoft` | `#E4EEF5` | "Wijzigen" button, tip block |
| `safe` | `#166534` | Text of the green 'veilig bij de post' card |
| `safeSoft` | `#D1FAE5` | Background of the green 'veilig bij de post' card |
| `photo` | `#DCCDB0` | Small photo placeholder |
| `photoSoft` | `#EFE3CB` | Large photo frame |
| `photoBorder` | `#CDBB98` | Dashed border of the photo frame |
| `line` | `#E6DFD2` | Border above the menu, dividers, handle of the bottom sheet |
| `overlay` | `rgba(21, 37, 58, 0.4)` | Dimmed screen behind a bottom sheet (ink at 40 %) |

Fonts: `fonts.heading` = Bricolage Grotesque 800 (screen titles, `xl` buttons); `fonts.body` / `bodyMedium` / `bodyBold` = DM Sans 400/500/700.

## Shapes and spacing

- Radius: cards 20, `md` buttons 14, `lg` buttons 16, `xl` buttons 20, inputs and tiles 12, photo frame 14, badges 999 (pill), bottom sheet top corners 24.
- Screen padding `lg` (20). Between blocks on a screen: `Stack gap="lg"`. Inside a card: `gap="md"`. Label and value: `gap` 2–6.
- Screen layout: content on top, the main action at the bottom in the thumb zone (`Stack flex={1} justify="space-between"`).
