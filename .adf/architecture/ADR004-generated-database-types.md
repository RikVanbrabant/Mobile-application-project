# ADR004: Generated database types, mapped to domain types

- **Status:** Accepted (2026-12-08)
- **Recorded by:** ADF `architecture` agent, executed by Claude (Anthropic)

## Context

The guidelines forbid `as` assertions and require everything to be typed. Without database types, Supabase returns `any`-like data, and `reportService` was untyped.

## Decision

- Generate `src/types/database.ts` with the Supabase CLI (`supabase gen types typescript`) and pass it to `createClient<Database>`.
- Services map database rows (`snake_case`, `null`) to domain types in `src/types` (`camelCase`, `undefined`).
- Columns that are plain `text` with a check constraint (municipality, gender, role, status) are narrowed with type guards (`isMunicipality`, `isGender`, `isRole`), never with `as`.
- After every SQL change the file is regenerated.

## Alternatives

- **Hand-written types:** no CLI needed, but they drift from the real schema without anyone noticing.

## Consequences

- Type errors appear in VS Code when a query uses a wrong column name.
- One extra step after each schema change.
