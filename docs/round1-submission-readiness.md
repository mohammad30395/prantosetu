# PrantoSetu Round 1 submission readiness

Reviewed December 4, 2026, Bangladesh time. Team **DU_Synapse** entered **Industry and Enterprise Automation** at Aethermind 2026 with **PrantoSetu**, an NGO Platform for Equitable Resource Allocation, Community Asset Management, and Microcredit. *Every resource. Every community. Lasting impact.*

## Project scope

| Module | Round 1 demonstration |
| --- | --- |
| Equitable Resource Allocation | Assess fictional community needs and compare preset water-programme interventions and budgets. |
| Community Asset Management | Review a fictional asset registry, the WP-003 Digital Asset Passport, and a sample inspection queue. |
| Responsible Microcredit Programme Support | Search the fictional borrower directory and view preset borrower, loan, installment, and repayment records. |

The proposed modules support **primary SDG Target 1.4 (No Poverty)** through more equitable access to basic services, economic resources, infrastructure, and responsible microfinance for poor and vulnerable communities. The illustrative water programme supports **secondary Target 6.1 (Clean Water and Sanitation)**. Indicator 6.1.1 identifies the evidence a real water programme would need. Asset functionality alone cannot establish safe-water access. Potential alignment includes 7.1 through solar access, 8.3 through productive livelihoods, 8.10 through indirect support for financial-services access, 10.2 through inclusion, and 12.5 through repair, reuse, and waste reduction. The prototype reports fictional figures and illustrative outcomes. [Updated project brief](PrantoSetu_Project_Brief.pdf) · [SDG evidence requirements](project-overview.md#sdg-alignment-and-proposed-pilot-measures)

## Static export and quality checks

- **12 exported routes.** `/`, `/dashboard/`, `/communities/`, `/assets/`, `/assets/demo-003/`, `/planner/`, `/maintenance/`, `/impact/`, `/microcredit/`, and borrower profiles at `/microcredit/MC-001/`, `/microcredit/MC-002/`, and `/microcredit/MC-003/`.
- **Build.** Lint, type checking, and production build passed on Node.js 24 using the existing dependencies. `frontend/out/index.html` and all 12 application pages served from a plain static HTTP server. The repository defines no separate automated test script.
- **Browser.** Chrome 158 rendered all 12 routes at 320, 390, 768, 1024, 1440, and 1920 CSS pixels. All 34 distinct internal destinations resolved, including section links. Checks found no horizontal overflow, broken assets, JavaScript or hydration errors, or unexpected outbound requests. Keyboard checks covered visible focus, mobile menu opening and dismissal, the dashboard skip link, and playback. The scenario disclosures, village selection, temporary planner review, borrower search, and all three borrower profiles passed.
- **Accessibility.** Axe reported zero automated WCAG 2.1 A/AA violations in 24 scans at 390 and 1440 CSS pixels after the borrower links’ accessible names were corrected. Browser checks confirmed the landmark and heading structure, the visible letters in village marker names, and the text contrast Axe flagged for manual review on the static fallback.
- **3D story.** All five stages, three projected leaders, and the intended impact cycle played through a 19.9-second loop. The pump pivot and linkage, water-stream origin, solar and livelihood highlights, synchronized pause and resume, automatic off-screen and hidden-document pause, poster handoff, context loss and recovery, reduced motion, and fallback without WebGL or JavaScript passed local checks. The U04 scene and poster are preserved.
- **Performance.** Representative samples on Chrome 158 with Apple M3 and ANGLE Metal measured 60 and 59.9 scene updates/s at 1440 and 1920 px, and 35.5 updates/s at emulated 390 px with DPR 3. First WebGL frames arrived at 346 ms at 1920 px and 345 ms at 390 px. At 1440 px, initial startup measured 552 ms and three fresh-context rechecks measured 341–477 ms, with a 347 ms median. The startup frame used 56 draw calls and cold subresources totaled 1.32 MB. Physical mobile devices and other browser engines were outside this verification.

## Rulebook, licensing, and source audit

The preliminary mockup window runs November 25 through December 5, 2026. Team registration is due December 4 and preliminary submissions are due December 5. Confirmed finalists may begin functional development December 11 at noon Bangladesh time, with the build window closing December 20 at 11:59 p.m. The build rules require original contributor commit history and activity on at least 8 of the 10 build days. The [compliance record](rulebook-compliance.md) preserves the project owner's account of the organizer's clarification allowing presentation-only Three.js animation. [Official rulebook, §§3, 5, and 7](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf)

The tracked source and cumulative U01–U06 changes were reviewed. The app exports prerendered pages with local assets and browser-only presentation state. It contains no functional backend, database schemas, API integration, server actions, authentication, AI inference, allocation or credit-scoring logic, live GIS, QR retrieval, persistent records, or financial processing. WP-003's QR symbol is labeled as a placeholder. The water and borrower fixtures remain fictional and unchanged. The source and reachable Git history checks found no sensitive files or matches for the credential signatures tested. Review of the demo data found no private borrower information. Original Git commits and contributor metadata were preserved. The committed GitHub Actions workflow runs frontend checks, and the npm advisory audit reported zero known vulnerabilities on the review date.

The team-authorized [MIT license](../LICENSE) uses the notice `Copyright (c) 2026 The PrantoSetu Team`. Both local fonts include SIL Open Font License notices. The [README](../README.md#ai-and-third-party-tool-disclosure) records AI and third-party tool use. The interface labels the AI-assisted 3D scene and poster, the AI-generated SVG fallback, and the generated schematic, asset illustration, and QR placeholder. [Scene provenance](hero-3d-scene.md)

## Four required submission links

| Requirement | Verified status and remaining work |
| --- | --- |
| Lean Canvas or pitch deck | Pending verification. Submit a Google Drive PDF of at most seven pages or slides with viewing access for anyone with the link. The repository contains the supplied project brief. The final deck link and its permissions are unverified. |
| Pitch video | Pending verification. Submit a public or unlisted YouTube video of at most three minutes following rulebook §3.3. The final video link, timing, and access are unverified. |
| Public GitHub repository | The [repository](https://github.com/mohammad30395/prantosetu) remains **private**. GitHub confirms its creation on December 2, 2026 at 12:42 a.m. Bangladesh time, which meets the November 25 cutoff. GitHub reports the MIT license. The final link requires public access. |
| Public static frontend prototype | The [production URL](https://prantosetu.vercel.app/) is publicly accessible. The homepage, dashboard, and microcredit directory returned HTTP 200. Vercel reports the ready production deployment from `main` at `33e63b9d1da1b0ad69915de365d103272ea2f617`. The U05–U06 V2 export is verified locally. Its deployment awaits U07. |

GitHub integration, publication, and V2 deployment are pending as part of U07. Verify the deck and video links, team registration, and submission receipt through the competition's submission process. [Official Round 1 requirements](https://aethermind.bracucc.org/)
