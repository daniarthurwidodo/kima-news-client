This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

## Architecture: screen based (required)

```
src/app/                 Expo Router routes only. A route re-exports a screen.
src/screens/<screen>/    <Screen>Screen.tsx plus that screen's own components/, hooks/, data/, models/ (add a folder only when needed)
src/shared/              components/ (kit in components/ui/), data/httpClient, models/, lib/, config
```

- A screen never imports from another screen. Move code to `shared/` once a second screen needs it.
- `shared/` never imports from `screens/` or `app/` (enforced by ESLint).
- Inside a screen folder keep the layers: data → hooks → components/screen.
- Import across folders with `@/…`; use `./` only within the same folder.

## Test-driven development (required)

Every change to behaviour follows red → green → refactor:

1. **Red** — write or update a test that describes the new behaviour (or reproduces the bug). Run it and confirm it fails for the expected reason.
2. **Green** — write the minimum code to make it pass.
3. **Refactor** — clean up with tests still green.

Rules:
- No production code without a failing test first. Bug fixes start with a test that reproduces the bug.
- Tests live next to the code they cover as `*.test.ts` / `*.test.tsx`.
- Mock the layer below, not the unit under test (screens mock hooks, hooks mock data, services mock repositories).
- Run `npm test` (jest-expo) and `npx tsc --noEmit` before declaring a task done; both must pass.
