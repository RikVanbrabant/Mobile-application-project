# Routing


- Expo Router with typed routes: use `router.navigate('/…')`, `router.replace(…)`, `<Redirect href="…" />` and the type `Href`. Never build URLs as plain strings outside these APIs.
- Route params: `useLocalSearchParams<{ id: string }>()`, then check them (`typeof id === 'string'`).
- Route file names are Dutch (`melding/[id].tsx`, `melden/waar.tsx`, `instellingen.tsx`); everything in `src/` is English.
- After adding a route: restart Expo and run "TypeScript: Restart TS Server" in VS Code.
- The root layout must render `<Slot />` on the first render; never wait for fonts or data there.
