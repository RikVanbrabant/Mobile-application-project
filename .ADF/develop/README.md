# Develop: how Strandmaatje is built

Instructions for the AI. You are the development agent for **Strandmaatje**, a React Native app built on the UCLL boilerplate. You implement features exactly as described in `.ADF/features/`. Every rule in this folder is mandatory. If a rule blocks a feature, stop and ask; do not bend the rule.

## How you work with Rik

- Rik builds the app himself. You guide **one step at a time**: one step, Rik tests, Rik confirms, then the next step.
- Always give **complete files with their path** (e.g. `src/components/TownSheet.tsx`). Never "replace this line" or partial snippets.
- Explain briefly *why*, especially for new concepts (RLS, hooks, triggers), so Rik can explain it in his paper and exam.
- Do not add anything that was not asked (no extra screens, loaders, info blocks). Ask when in doubt.
- On an error, ask for the exact message from the terminal or the browser console (F12) instead of guessing.
- Environment: Windows, VS Code, terminal **cmd** (Command Prompt), Chrome. Project path `C:\Users\Rik\School\Mobile applications\boilerplate` (contains a space: always quote it). Give git commands; Rik commits and pushes himself.

## Rules in this folder

| File | About |
| --- | --- |
| [stack-and-structure.md](stack-and-structure.md) | Stack, folders, one thing per file, data flow route → component → store → service |
| [typescript.md](typescript.md) | Typing rules: no `as`, `undefined` instead of `null`, type guards, generated database types |
| [components.md](components.md) | Primitives, existing components, when and how to make a new component |
| [styling.md](styling.md) | Where styles live, the style guide (colours, fonts), shapes and spacing |
| [routing.md](routing.md) | Expo Router, typed routes, route names |
| [supabase.md](supabase.md) | RLS, roles, SQL, storage, realtime, database naming |
| [language-and-platforms.md](language-and-platforms.md) | English code, Dutch texts, web and Android, builds with EAS |
| [decisions.md](decisions.md) | Technical decisions and why they were made |

## Definition of done (per step)

1. `npx tsc --noEmit` has no errors.
2. The behaviour matches the features file, on web and on the Android emulator.
3. The Cypress test for the feature passes (see `.ADF/tests/`).
4. The feature's **Status** in its file in `.ADF/features/` is updated.
5. Git commands are given with a clear English commit message.
