# Privacy claims: source check, 2026-12-04

Static reading of the iOS working tree (head `d6e40cb`). No network traffic capture, device test or legal review was done.

| Claim | Evidence in the iOS repository |
|---|---|
| No networking, third-party libraries, analytics, ads or crash SDK | Imports in `Reset/` and `ResetWidgets/` are only SwiftUI, Foundation, UIKit, Charts, StoreKit, SQLite3, WidgetKit, AppIntents, UserNotifications. No `URLSession`; `project.yml` lists no packages |
| Only Apple's StoreKit contacts a server | `Reset/App/EntitlementService.swift`; one non-consumable |
| Only permission is notifications, for one optional daily reminder (checked 2026-12-07, `3888199`) | `DailyReminder` in `Reset/App/AppModel.swift` (local notification, off by default, cancelled on erase); toggle in `Reset/Features/ProfileViews.swift`; no usage-description keys in either `Info.plist` |
| Outbound actions: Reddit links, progress card, craving message (checked 2026-12-08) | `StoriesView` in `Reset/Features/ProfileViews.swift`; `ShareCardRow` in `Reset/Features/InsightsView.swift`; `ShareLink` in `Reset/Features/SOSView.swift` |
| Product details, savings goal, skipped purchases, checklist (checked 2026-12-08) | `ProductDetails` and `Preferences` in `Reset/Core/Domain/Models.swift` |
| Local storage, file protection, no backup | `Reset/Core/Persistence/LocalStore.swift` (App Group, complete protection, excluded from backup). Protection is not verified on a locked physical device |
| Fields stored | `Reset/Core/Domain/Models.swift` |
| Preferences storage | `ThemeChoice` in UserDefaults; `WidgetStatus` in App Group defaults; privacy manifest declares UserDefaults only |
| Export: readable JSON, no receipts | `Reset/Core/Services/ExportService.swift` |
| Erase | `PrivacyView` in `Reset/Features/ProfileViews.swift` |
| Support links open only on tap | `Reset/Features/SupportView.swift` |
| Under 18: nothing saved | `Reset/Features/OnboardingView.swift` |
| No support email or policy URL yet | `AppLinks` values are `nil` |

Re-check this table when the app changes. The in-app privacy link also needs the published policy URL (`AppLinks.privacyPolicy`).
