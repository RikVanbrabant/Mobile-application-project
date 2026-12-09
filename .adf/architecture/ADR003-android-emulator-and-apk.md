# ADR003: Android emulator with Expo Go for development, APK for delivery

- **Status:** Accepted (2026-12-08)
- **Recorded by:** ADF `architecture` agent, executed by Claude (Anthropic)

## Context

The project runs on Expo SDK 52. The developer uses Windows and owns an iPhone. Expo Go from the App Store only supports the newest SDK, a build for a physical iPhone needs a paid Apple Developer account ($99 per year), and an iOS simulator requires macOS. The deadline is 31/12/2026.

## Decision

- Develop and test on the Android emulator (Android Studio, Pixel 8, API 35) with Expo Go for SDK 52, which Expo CLI installs automatically.
- Deliver an Android `.apk` built with `eas build -p android --profile preview` (free).
- Stay on SDK 52; no SDK upgrade before the deadline.
- If a needed native module is not available in Expo Go, switch to an EAS development build for Android.

## Alternatives

- **Upgrade to the newest SDK to use Expo Go on the iPhone:** several major upgrades with breaking changes, too risky before the deadline.
- **iOS ad-hoc build:** requires a paid Apple Developer account.

## Consequences

- No native iOS testing; the PWA remains usable on iPhone.
- `eas.json` profile `preview` must produce an Android APK; the iOS simulator setting there is irrelevant.
