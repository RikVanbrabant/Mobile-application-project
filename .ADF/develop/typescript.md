# TypeScript rules


- Strict mode; no `any`.
- **No `as` assertions** (only the existing ones in the boilerplate primitives stay) and **no `never`**.
- Use **`undefined`, not `null`**, in own code. `null` only appears in `database.ts` and is converted in services.
- Narrow untrusted values (database text columns with a check constraint, route params) with **type guards**: `isRole`, `isTown`, `isGender` (`(value: unknown): value is X` using `LIST.some((item) => item === value)`).
- Constant lists are `as const` tuples with a derived union type: `export const TOWNS = [...] as const; export type Town = (typeof TOWNS)[number];`
- Props are an `interface XxxProps` directly above the component. Optional props have defaults in the parameter list.
- The Supabase client is typed: `createClient<Database>(…)`. After **every** SQL change, regenerate the types:
  `npx supabase gen types typescript --project-id aemnatxmzjxbgywtpskj --schema public > src\types\database.ts` (in cmd)
- `npx tsc --noEmit` must show no errors before a step is done. (The `*.stories.tsx` files from the boilerplate still have errors; they are known and not caused by our code.)
