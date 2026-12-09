# ADR002: Location per municipality instead of GPS

- **Status:** Accepted (since 1.0.0, recorded 2026-12-08)
- **Recorded by:** ADF `architecture` agent, executed by Claude (Anthropic)

## Context

A report must reach people on the same beach. Live GPS tracking of users is privacy-sensitive, drains batteries and needs background location permissions.

## Decision

Users choose one of the ten Belgian coastal municipalities. A report belongs to one municipality. Users see, and will later be notified about, reports of their chosen municipality only. Both `profiles.municipality` and `reports.municipality` have a check constraint with the ten names.

## Alternatives

- **Live GPS with a radius:** more precise, but tracking, permissions and battery use do not fit the purpose.
- **Free-text location:** no reliable matching between users.

## Consequences

- Simple matching (equality on one column) and simple RLS.
- A user who moves to another beach must change the municipality manually (picker on the start screen and in settings).
