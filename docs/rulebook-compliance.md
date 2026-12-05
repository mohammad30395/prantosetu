# Rulebook compliance

This document records the current prototype and earlier milestones under the Aethermind 2026 Round 1 static mockup exemption and the project brief's implementation limits. All dates and times below use Bangladesh time. See sections 3, 5, 6, and 7 of the [official Aethermind 2026 rulebook](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf).

| Date | Requirement |
| --- | --- |
| November 25, 2026 | Earliest eligible GitHub repository creation date and start of the preliminary mockup window |
| December 4, 2026 | Team registration deadline |
| December 5, 2026 | Original preliminary submission deadline and end of the static mockup window in the published rulebook |
| December 6, 2026, 11:59 a.m. | Extended preliminary submission deadline on the organizer site |
| December 11, 2026, 12:00 p.m. | Official product build begins |
| December 20, 2026, 11:59 p.m. | Core product build ends |
| December 21, 2026, 2:00 p.m. | Demo Day code freeze |

## Preliminary scope

Round 1 permits static frontend mockups, presentation-only interactions, and documentation for the submission. Before the product-build window opens, the project brief excludes functional backend or asset-management logic, database implementations and schemas, API routes and integrations, server actions, authentication, AI/ML, allocation and budget optimization, live GIS, and persistent application data. It also excludes dormant implementations, prewritten functional code for later use, and reuse of existing project code. Future architecture remains conceptual. Demo values must be clearly labeled fictional.

The Round 1 submission requires publicly accessible links for the repository and the deployed prototype, alongside the pitch deck and video. The repository must have been created on or after November 25. Authenticated GitHub metadata checked during F10 confirms creation on December 2, 2026 at 12:42:13 a.m. Bangladesh time and private visibility. The project owner reported organizer confirmation that development can stay private until completion, when the owner can make the repository public.

F03 uses a static export with only presentation interactions. The homepage labels its scene and asset records as illustrative. Its displayed values are the approved fictional inventory (33 existing water points, 24 functional, 9 broken, 72.7% asset functionality) and intervention plan (8 repairs and 6 new installations). The fictional WP-003 passport records a broken asset in Village C with an inspection required and unverified water quality. Other approved scenario figures are documented in the [project overview](project-overview.md).

For F04, the project owner reported that the event organizer confirmed that presentation-only, client-side Three.js animation is permitted during the Round 1 static frontend prototype phase. This records the owner's account of the clarification. A verbatim organizer message was not supplied. The scene uses preset geometry, timing, and marker states and preserves the F03 fictional figures. The animation controls only affect the visual playback. The project is served as a static export.

F05 extends the static homepage with the proposed workflow, features, impact indicators, and pricing hypotheses. The fictional case study shows two preset plans and a static village inventory. Its comparison reports additional functional water points. Verified drinking-water access would require separate field evidence.

F06 shows preset inventory and budget values in the static NGO dashboard. F07 uses the same fictional scenario for its schematic, registry totals, sample records, and WP-003 passport. Marker selection switches among predefined village details. The registry and timeline display fictional records, the QR illustration is a visual placeholder, and the passport describes field checks that would be required before making a decision.

F08 displays fixed costs, outcomes, and bar widths for two fictional allocation plans. Its rationale identifies villages for potential assessment and explains the assumptions behind the preset comparison. The radio selection, checklist, and review preview are transient browser UI. Field verification stays pending throughout the demo.

F09 presents a static maintenance queue with fictional follow-ups and a donor report using the preset F08 projections. The report distinguishes inventory functionality and projected additions from verified drinking-water access. Proposed indicators identify the field evidence needed for reporting, including water quality, service availability, accessibility, and repair history.

The PrantoSetu rebrand adds a presentation-only microcredit preview with preset fictional borrower, loan, installment, and transaction records. Directory search filters sample records in the browser. Round 1 remains a static export.

U01 reflects DU_Synapse's registered primary SDG Target 1.4 and preserves Target 6.1 as the secondary water-programme alignment. It updates static content and proposed pilot measures. The existing illustrative water scene, fictional records, and lending preview stay within the documented Round 1 scope. The wider 3D scene and storyboard are planning documents at this stage. [Frontend V2 roadmap](frontend-v2-update-plan.md)

U02 expands the fictional scene with a hand-operated tube well, solar-roof house, tailoring workshop, and village shop. The characters, ambient movement, and water are decorative. Water inventory totals still describe only the fictional water-programme scenario. The new village assets present possible use cases, with no live records, financial actions, energy calculations, or SDG results. The 20-second story and module overlays remain future presentation milestones. [U02 scene, provenance, and verification](hero-3d-scene.md#u02-integrated-community-development-ecosystem)

U03 adds a predetermined five-stage animation and temporary HTML caption. The moving connections depict illustrative programme support, and the pump, solar light, and sewing machine are decorative. The closing caption identifies Target 1.4 contributions as proposed. The water and borrower records remain fictional. The renderer runs entirely in the browser and performs no allocation, lending, or measurement of community outcomes. This implementation uses the existing presentation-only scope above. [U03 animation and verification](hero-3d-scene.md#u03-community-development-story)

U04 adds three explanatory HTML cards, decorative leaders to fixed scene anchors, and an intended-impact sequence. Their emphasis and pulses read the existing presentation clock. The labels describe proposed services and outcomes. The water-programme records remain a separate fictional disclosure. No overlay reads operational records or performs allocation, lending, or measurement. [U04 scene integration](hero-3d-scene.md#u04-reference-aligned-hero)

U06R repairs decorative tree geometry and aligns the static text with slide 6 of the final Round 1 pitch deck. Target 1.4 is primary. Targets 6.1, 7.1, 8.3, 8.10, 10.2, and 12.5 are secondary proposed contributions. Indicator 1.4.1 and the water-specific Indicator 6.1.1 identify pilot evidence requirements. The organizer clarification above continues to describe the scope of the browser-only scene.

## Licensing and disclosure

The competition requires public code under an open-source license. The team-authorized [MIT License](../LICENSE) uses `Copyright (c) 2026 DU_Synapse`. The two bundled fonts have separate SIL Open Font License notices.

The [README](../README.md) records assistance from ChatGPT and Codex and the use of Three.js and other tools. The homepage displays **AI-assisted 3D illustration** beside the fictional data and labels the original SVG fallback when displayed. The supplied AI-generated design concept is an external visual reference. Project documentation distinguishes planned features from the static preview.

## Current release

Vercel serves the public static prototype from `main`. GitHub reports the renamed repository as public, recognizes the MIT license, and retains the original eligible creation date. The frontend updates cover browser-local theme preferences, an Operations Story Dashboard, and manual showcase navigation with fictional inputs. [Production prototype](https://prantosetu.vercel.app/) · [GitHub repository](https://github.com/mohammad30395/prantosetu) · [Readiness record](round1-submission-readiness.md)

The organizer site and the organizer email shown by the team confirm a 12-hour extension to **December 6, 2026, at 11:59 a.m. Bangladesh time**. The published §5.3 exemption still names December 5 as the last day of the original static mockup window. The team reports that its entry was already locked. The owner authorized the repository and production updates and accepted the unresolved competition question. Independent confirmation that the extension allowed further development or publication for an already locked submission was unavailable. Public accessibility of the release does not verify portal acceptance. [Organizer site](https://aethermind.bracucc.org/) · [Rulebook §5.3](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf#page=13)

## F10 submission readiness

The F10 findings below are historical. The [local verification](frontend-plan.md#f10-integration-and-quality-assurance) confirmed eight exported pages and zero external resource requests in the route check. The source review covered browser-only interactions, fixed fictional records, and the absence of backend routes, database schemas, persistence, API integrations, authentication, AI/ML, and optimization implementation. The history review found zero matches for the sampled API token and private key signatures. Asset review confirmed the bundled font notices and the documented AI disclosures for the homepage scene, village schematic, asset artwork, and QR placeholder.

| Round 1 requirement | F10 finding |
| --- | --- |
| Public code and open-source license | At F10, GitHub was private and MIT copyright attribution and authorization were pending. |
| Public static prototype | During F10, the [Vercel homepage](https://aid360-ai.vercel.app/) served an earlier version. `/dashboard/`, `/maintenance/`, and `/impact/` returned HTTP 404. |
| Google Drive pitch PDF and YouTube pitch | Final public or unlisted links await verification. |
| Registration and submission confirmation | Awaiting confirmation. |

The four required links in the original rulebook were the deck, video, public repository, and deployed static prototype. The current deadline is recorded above.
