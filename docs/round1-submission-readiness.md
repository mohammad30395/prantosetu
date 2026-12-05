# PrantoSetu Round 1 submission readiness

Originally reviewed December 4, 2026, Bangladesh time. Current release information was updated December 6. Team **DU_Synapse** entered **Industry and Enterprise Automation** at Aethermind 2026 with **PrantoSetu**, an NGO Platform for Equitable Resource Allocation, Community Asset Management, and Microcredit. *Every resource. Every community. Lasting impact.*

## Project scope

| Module | Round 1 demonstration |
| --- | --- |
| Equitable Resource Allocation | Assess fictional community needs and compare preset water-programme interventions and budgets. |
| Community Asset Management | Review a fictional asset registry, the WP-003 Digital Asset Passport, and a sample inspection queue. |
| Responsible Microcredit Programme Support | Search the fictional borrower directory and view preset borrower, loan, installment, and repayment records. |

The proposed modules support **primary SDG Target 1.4 (No Poverty)** through access to basic services, economic resources, and responsible microfinance. The frontend follows slide 6 of `PrantoSetu_Round_1_Pitch_Deck_Final.pdf`. Its six proposed secondary targets are **6.1** (safe drinking water), **7.1** (solar energy), **8.3** (livelihoods and small enterprises), **8.10** (indirect financial inclusion through microcredit), **10.2** (social and economic inclusion), and **12.5** (repair, reuse and waste prevention). A pilot would verify household basic-service access for Indicator 1.4.1, track service gaps and suitable credit access, and collect water-specific evidence for Indicator 6.1.1. The earlier project brief PDF, page 7, groups five targets under a separate “Additional potential alignment” heading. [Earlier project brief](PrantoSetu_Project_Brief.pdf) · [SDG evidence requirements](project-overview.md#sdg-alignment-and-proposed-pilot-measures)

## Current frontend verification

- Node.js 24 passed `npm ci`, lint, type checking, and the production build. A plain HTTP server served all 12 static application routes.
- Chrome checked the 12 routes in both themes at 320, 390, 768, 1024, 1440, and 1920 CSS pixels. All 36 internal destinations resolved. The checks observed no document overflow, broken assets, hydration errors, or external runtime requests.
- Eight axe A/AA scans of the homepage and dashboard at 390 and 1440 CSS pixels reported no findings. Manual browser automation exercised keyboard navigation, the mobile workspace disclosure, theme synchronization, the slider, reduced motion, and the Three.js poster fallback. Touch and small viewports were emulated.
- The delayed-hydration reproduction passed after the theme fix. One Chrome profile also fetched the versioned SVG after loading the legacy droplet at the old URL. The PNG matched the approved mark. The reported Safari tab state was outside this browser test.

[Dashboard before the redesign](media/operations-dashboard-before.webp) · [Operations Story Dashboard in Dark Mode](media/operations-dashboard.webp)

## Historical verification through U06R

- **12 exported routes.** `/`, `/dashboard/`, `/communities/`, `/assets/`, `/assets/demo-003/`, `/planner/`, `/maintenance/`, `/impact/`, `/microcredit/`, and borrower profiles at `/microcredit/MC-001/`, `/microcredit/MC-002/`, and `/microcredit/MC-003/`.
- **Build.** Lint, type checking, and production build passed on Node.js 24 using the existing dependencies. `frontend/out/index.html` and all 12 application pages served from a plain static HTTP server. The repository defines no separate automated test script.
- **Browser.** Chrome 158 rendered all 12 routes at 320, 390, 768, 1024, 1440, and 1920 CSS pixels. All 34 distinct internal destinations resolved, including section links. Checks found no horizontal overflow, broken assets, JavaScript or hydration errors, or unexpected outbound requests. Keyboard checks covered visible focus, mobile menu opening and dismissal, the dashboard skip link, and playback. The scenario disclosures, village selection, temporary planner review, borrower search, and all three borrower profiles passed.
- **Accessibility.** Axe reported zero automated WCAG 2.1 A/AA violations in 24 scans at 390 and 1440 CSS pixels after the borrower links’ accessible names were corrected. Browser checks confirmed the landmark and heading structure, the visible letters in village marker names, and the text contrast Axe flagged for manual review on the static fallback.
- **3D story.** All five stages, three projected leaders, and the intended impact cycle played through a 19.9-second loop. The pump pivot and linkage, water-stream origin, solar and livelihood highlights, synchronized pause and resume, automatic off-screen and hidden-document pause, poster handoff, context loss and recovery, reduced motion, and fallback without WebGL or JavaScript passed local checks. The U04 scene and poster are preserved.
- **Performance.** Representative samples on Chrome 158 with Apple M3 and ANGLE Metal measured 60 and 59.9 scene updates/s at 1440 and 1920 px, and 35.5 updates/s at emulated 390 px with DPR 3. First WebGL frames arrived at 346 ms at 1920 px and 345 ms at 390 px. At 1440 px, initial startup measured 552 ms and three fresh-context rechecks measured 341–477 ms, with a 347 ms median. The startup frame used 56 draw calls and cold subresources totaled 1.32 MB. Physical mobile devices and other browser engines were outside this verification.
- **U06R recheck, December 5.** Lint, type checking, and static export passed after the scene and SDG corrections. Chrome verified all routes and internal destinations, the single primary and six secondary targets, and the updated poster and five-stage story. [Tree geometry and local measurements](hero-3d-scene.md#u06r-tree-geometry)

## Rulebook, licensing, and source audit

The published rulebook describes an original static mockup window of November 25 through December 5, 2026. The organizer extended the preliminary submission deadline to December 6 at 11:59 a.m. Bangladesh time. [Organizer announcement](https://aethermind.bracucc.org/) Confirmed finalists may begin functional development December 11 at noon Bangladesh time, with the build window closing December 20 at 11:59 p.m. The build rules require original contributor commit history and activity on at least 8 of the 10 build days. The [compliance record](rulebook-compliance.md) preserves the project owner's account of the organizer's clarification allowing presentation-only Three.js animation. [Official rulebook, §§3, 5, and 7](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf)

The tracked source and cumulative U01–U06 changes were reviewed. The app exports prerendered pages with local assets and browser-only presentation state. It contains no functional backend, database schemas, API integration, server actions, authentication, AI inference, allocation or credit-scoring logic, live GIS, QR retrieval, persistent records, or financial processing. WP-003's QR symbol is labeled as a placeholder. The water and borrower fixtures remain fictional and unchanged. The source and reachable Git history checks found no sensitive files or matches for the credential signatures tested. Review of the demo data found no private borrower information. Original Git commits and contributor metadata were preserved. The committed GitHub Actions workflow runs frontend checks, and the npm advisory audit reported zero known vulnerabilities on the review date.

The team-authorized [MIT license](../LICENSE) uses the notice `Copyright (c) 2026 DU_Synapse`. Both local fonts include SIL Open Font License notices. The [README](../README.md#ai-assistance-and-third-party-tools) records AI and third-party tool use. The interface labels the AI-assisted 3D scene and poster, the AI-generated SVG fallback, and the generated schematic, asset illustration, and QR placeholder. [Scene provenance](hero-3d-scene.md)

## Four required submission links

| Requirement | Verified status and remaining work |
| --- | --- |
| Lean Canvas or pitch deck | The local final pitch deck has seven slides. Its Google Drive link and public viewing permissions await verification. |
| Pitch video | Pending verification. Submit a public or unlisted YouTube video of at most three minutes following rulebook §3.3. The final video link, timing, and access are unverified. |
| Public GitHub repository | The [repository](https://github.com/mohammad30395/prantosetu) is public. GitHub confirms its creation on December 2, 2026 at 12:42 a.m. Bangladesh time and recognizes the MIT license. |
| Public static frontend prototype | Vercel serves the public static export at the original [production domain](https://prantosetu.vercel.app/). U07 was an earlier release at `d7f09b491611556908afa4ce37edc2ed466ddf04`, before U06R and the current branding, theme, dashboard, and showcase work. [Historical U07 PR](https://github.com/mohammad30395/prantosetu/pull/3) · [Current main history](https://github.com/mohammad30395/prantosetu/commits/main/) |

The team reports that the Round 1 entry was submitted and locked. The portal receipt, registration, and exact Drive and YouTube submission links have not been independently verified. The owner authorized the later public frontend updates. Organizer authorization covering updates to the locked entry remains unverified. [Compliance notes](rulebook-compliance.md#current-release)
