# Privacy claims: source check, 2026-12-04

Static reading of the iOS working tree (head `d6e40cb`). No network traffic capture, device test or legal review was done.

| Claim | Evidence in the iOS repository |
|---|---|
| No networking, third-party libraries, analytics, ads or crash SDK | Imports in `Reset/` and `ResetWidgets/` are only SwiftUI, Foundation, UIKit, Charts, StoreKit, SQLite3, WidgetKit, AppIntents. No `URLSession`; `project.yml` lists no packages |
| Only Apple's StoreKit contacts a server | `Reset/App/EntitlementService.swift`; one non-consumable |
| No permissions or notifications | No usage-description keys in either `Info.plist`; no UserNotifications import |
| Local storage, file protection, no backup | `Reset/Core/Persistence/LocalStore.swift` (App Group, complete protection, excluded from backup). Protection is not verified on a locked physical device |
| Fields stored | `Reset/Core/Domain/Models.swift` |
| Preferences storage | `ThemeChoice` in UserDefaults; `WidgetStatus` in App Group defaults; privacy manifest declares UserDefaults only |
| Export: readable JSON, no receipts | `Reset/Core/Services/ExportService.swift` |
| Erase | `PrivacyView` in `Reset/Features/ProfileViews.swift` |
| Support links open only on tap | `Reset/Features/SupportView.swift` |
| Under 18: nothing saved | `Reset/Features/OnboardingView.swift` |
| No support email or policy URL yet | `AppLinks` values are `nil` |

Re-check this table when the app changes. The in-app privacy link also needs the published policy URL (`AppLinks.privacyPolicy`).
