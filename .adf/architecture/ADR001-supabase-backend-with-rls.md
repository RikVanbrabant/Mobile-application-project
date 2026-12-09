# ADR001: Supabase as backend, authorization with RLS

- **Status:** Accepted (since 1.0.0, recorded 2026-12-08)
- **Recorded by:** ADF `architecture` agent, executed by Claude (Anthropic)

## Context

The app needs accounts, roles, shared data between users, and later file storage and live updates. There is no budget and no time to build and host an own API.

## Decision

Use Supabase (free plan, region Frankfurt) for Auth, Postgres, Storage and Realtime. The app talks to Supabase directly with the publishable key. Every table has Row Level Security; what a user may read or change is decided by policies that use `auth.uid()` and the role in `profiles.role`.

## Alternatives

- **Firebase:** similar features, but NoSQL and security rules in a separate language; Postgres and SQL policies are easier to explain.
- **Own Node/Express API:** full control, but hosting, auth and security would all be own work.

## Consequences

- Authorization is enforced in the database, so a modified app cannot bypass it.
- Every new table or bucket needs explicit policies; forgetting one means "no access", not "open access".
- The free project pauses after a week of inactivity.
