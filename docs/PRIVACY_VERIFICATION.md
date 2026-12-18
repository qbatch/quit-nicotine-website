# Privacy claims: source check, 2026-12-10

Static reading of the iOS working tree (`implement/adr-049-redesign`, head `78681bc` plus uncommitted changes). No network traffic capture, device test or legal review was done.

| Claim | Evidence in the iOS repository |
|---|---|
| No networking, third-party libraries, analytics, ads or crash SDK | Imports across app, widget and watch targets are Apple frameworks only; no `URLSession`, `NWConnection` or CloudKit; `project.yml` lists no packages |
| Only Apple's StoreKit contacts a server | `Reset/App/EntitlementService.swift`; one non-consumable |
| Permissions: notifications (optional) and Face ID (optional app lock) | `DailyReminder` in `Reset/App/AppModel.swift`; `Reset/App/AppLock.swift`; `NSFaceIDUsageDescription` in `Reset/App/Info.plist` |
| Local storage, file protection, no backup | `Reset/Core/Persistence/LocalStore.swift`. Not verified on a locked physical device |
| Watch data, watch storage excluded from backup | `Reset/Core/Services/WatchProtocol.swift`, `ResetWatch/WatchModel.swift` |
| Lock Screen countdown | `Reset/App/CravingActivity.swift` |
| Fields stored | `Reset/Core/Domain/Models.swift` |
| Export and restore | `Reset/Core/Services/ExportService.swift`, `Reset/Features/RestoreView.swift` |
| Erase turns off reminder and app lock | `erase()` in `Reset/App/AppModel.swift` |
| Outbound actions: Reddit, progress card, craving message, support links | `Reset/Features/ProfileViews.swift`, `InsightsView.swift`, `SOSView.swift`, `SupportView.swift` |
| Under 18: nothing saved | `Reset/Features/OnboardingView.swift` |
| No reviewed support entries, exercises or program days | `Reset/Resources/content.json` (0 reviewed) |
| No support email, policy or website URL in the app | `AppLinks` values are `nil`; terms points to Apple's standard licence |
| Website hosting | GitHub Pages (`.github/workflows/deploy.yml`) |

Re-check this table when the app changes.

## Update 2026-12-17

Spot check of the iOS working tree (`main` at `8f67b60` plus uncommitted changes), static reading only. Changes reflected in the policy: programme reminders, add-only Photos access for achievement cards, subscriptions, language choice, over-target marking. The app no longer shows support contacts, so the support-link and copy claims were removed. No network capture or legal review.

## Update 2026-12-17: optional analytics

The app added Firebase Analytics (app commit `ca62961`), so the earlier "no third-party libraries, analytics" row no longer holds. Checked by static reading: `Reset/App/UsageSharing.swift` (consent, events, reset), `project.yml` (collection off by default, no IDFV or ad use), `Reset/Resources/PrivacyInfo.xcprivacy`, `store/privacy-policy.md` (source wording). Automatic collection by Google's software was not verified by network capture. Retention period and support contact are not decided. No legal review.

## Update 2026-12-18: retention and dates

Owner decisions: privacy policy effective date 18 December 2026; analytics event-data retention 14 months. The retention setting lives in the Firebase/Google Analytics console, not in the app repository (`project.yml`, `store/privacy-policy.md` and `UsageSharing.swift` hold no retention value), so it could not be verified from code. The policy states 14 months; someone with console access must confirm the setting matches. The app repository's `store/privacy-policy.md` still shows the retention as an owner-to-set placeholder and should be aligned (not changed from here).
