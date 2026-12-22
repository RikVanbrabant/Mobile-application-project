# Stack, folder structure and data flow

## Stack (do not change versions)

Expo SDK 52, React Native 0.76, React 18.3, Expo Router v4 with typed routes, Zustand 5, TypeScript strict, Supabase (`@supabase/supabase-js`), AsyncStorage for the session. Install Expo packages only with `npx expo install <package>` so they match SDK 52.


## Folder structure (keep the boilerplate structure)

| Folder | Contains | Rules |
| --- | --- | --- |
| `app/` | Routes only | A route file composes a screen from components and reads route params. No Supabase calls, no business logic, no `StyleSheet` beyond small layout tweaks. Default export only here. |
| `app/(app)/` | Screens behind login | `_layout.tsx` is the login gate. |
| `src/components/primitives/` | Base building blocks | Extend or restyle, never replace or bypass. |
| `src/components/` | App components (one per file) | Presentational: data in via props, events out via callbacks. Sub-folders per area are allowed (e.g. `auth/`, `report/`). |
| `src/state/` | Zustand stores (`useXxxStore.ts`) | The only layer components get data and actions from. |
| `src/services/` | Supabase access (`xxxService.ts`) | The only layer that imports `supabase`. |
| `src/types/` | Domain types and type guards | One concept per file (`User.ts`, `Report.ts`, `Town.ts`); `database.ts` is generated (never edit it by hand). |
| `src/theme/` | `lightColors`, `darkColors`, `fonts` (`index.ts`) and the hooks `useColors()` / `useIsDark()` (`useColors.ts`) | The only place where colour values and font names are written. |
| `src/utils/` | Small pure helpers (formatting) | No React, no Supabase. |

**Theme:** `src/state/useThemeStore.ts` holds the choice "Systeem", "Licht" or "Donker"; `src/services/settingsService.ts` stores it on the device (AsyncStorage) and is the only file that reads or writes it; `src/theme/useColors.ts` turns it into the active palette.

**One thing per file:** one component, one store, one service or one type concept per file, named after what it exports (`ReportListItem.tsx` exports `ReportListItem`). Use named exports (`export function X`) everywhere except route files.


## Data flow (strict)

```text
route (app/) → component (src/components) → store (src/state) → service (src/services) → Supabase
```

- Components never import from `src/services`.
- Screens read state with selectors: `const reports = useReportStore((state) => state.reports);`
- **Services:** `async` functions that call Supabase, throw on error (`if (error !== null) throw error;`), and return **domain types**, never raw rows. They map `snake_case` to `camelCase` and `null` to `undefined`.
- **Stores:** `create<XxxState>((set, get) => ({ … }))`. Every async action sets `isLoading`, catches the error, logs it with `console.error`, and stores a Dutch message in `error: string | undefined`, unless the caller must react to the failure (then rethrow, as `login` does).
