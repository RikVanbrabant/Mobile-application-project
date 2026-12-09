# ADR005: Own bottom sheet on React Native Modal

- **Status:** Accepted (2026-12-08)
- **Recorded by:** ADF `architecture` agent, executed by Claude (Anthropic)

## Context

The municipality picker must slide up from the bottom and match the mockups; a browser dropdown is not allowed (SM-01 analysis, DEC-001). It must work on web and Android, and UI must be built from the primitives.

## Decision

Build `MunicipalitySheet` on React Native's `Modal` (`animationType="slide"`, `transparent`) with a dimmed backdrop, a white panel with rounded top corners, and rows built from `Pressable`, `Row`, `Text` and `Icon`.

## Alternatives

- **`@gorhom/bottom-sheet`:** drag gestures, but needs Reanimated and Gesture Handler, extra setup and more web issues.
- **Native picker / `<select>`:** does not match the design.

## Consequences

- No drag-to-close; closing happens by tapping the backdrop, choosing a municipality, or the Android back button (`onRequestClose`).
- The same component is reused in the settings screen (SM-06).
