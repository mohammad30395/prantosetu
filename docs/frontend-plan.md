# Frontend plan

## Route plan

| Route | Purpose | Status |
| --- | --- | --- |
| `/` | Three-module introduction, SDG hierarchy, integrated 3D village, and five-slide prototype showcase | Static homepage with U15 showcase |
| `/dashboard` | Operations Story Dashboard with illustrative programme metrics, intervention timeline, borrower overview, and impact tracking | U13 static dashboard |
| `/communities` | Fictional inventory and selectable village assessments | F07 static coverage screen |
| `/assets` | Fictional inventory totals and sample asset records | F07 static registry |
| `/assets/demo-003` | WP-003 digital asset passport and illustrative inspection history | F07 static passport |
| `/planner` | Preset plan comparison, rationale, and demo human review | F08 static planner |
| `/maintenance` | Fictional inspection and maintenance follow-ups | F09 static queue |
| `/impact` | Donor briefing with preset projections and evidence needs | F09 static report |
| `/microcredit` | Searchable fictional borrower directory and portfolio counts | Static microcredit preview |
| `/microcredit/[borrowerId]` | Three pre-rendered borrower profiles with loan records, installments, and transaction references | Static microcredit preview |

The implemented screens use static, fictional content and presentation-only navigation. Dynamic data, live maps, and functional workflows belong to the official build phase.

## Visual direction

The approved V2 reference guides the dark navigation, split hero, mint headline, SDG indicators, and ivory module introduction. The integrated Three.js village illustrates water, solar, tailoring, and retail use cases. The current PrantoSetu identity uses the team-approved U09 Concept 3 community symbol and outlined wordmark. [Design system](design-system.md) · [3D scene guide](hero-3d-scene.md) · [Frontend V2 roadmap](frontend-v2-update-plan.md)

## Landing navigation

| Label | Destination | Availability |
| --- | --- | --- |
| Home | `#home` | Hero |
| Problem | `#problem` | Challenge section |
| Explore Prototype | `/dashboard` | Static NGO operations dashboard |
| Solution | `#solution` | The three proposed modules |
| How It Works | `#how-it-works` | Six-stage proposed workflow and hero CTA target |
| Features | `#features` | Twelve proposed capabilities across allocation, assets, microcredit, and reporting |
| Impact | `#impact` | Primary Target 1.4, six secondary targets, and proposed pilot measures |
| Pricing | `#pricing` | B2B pricing hypotheses |

The mobile menu uses a native disclosure, with a client enhancement for Escape and link selection. At 76 rem the hero splits and floats three cards over the scene. Smaller layouts place the scene and module cards in flow below the hero text.

`page.tsx` assembles the landing sections. `HeroVisual` contains the 3D village and fictional water-programme disclosure. `HeroScene` renders a static poster and initializes the browser-only renderer when motion preferences allow. HTML cards explain the modules, and a button controls the animation. The integrated workflow links to `#case-study` for the separate five-village example under secondary SDG Target 6.1.

The workspace has a desktop sidebar, a tablet grid, and a native navigation disclosure on mobile. The Operations Story Dashboard reuses the approved village poster, fictional water and loan fixtures, and existing prototype routes. Its charts include visible text values, and the planning panel links to the homepage case study. The homepage and workspace share one browser-local theme preference.

The operations shell links the dashboard, community coverage, registry, Planner, Maintenance, and Impact Report. WP-003 opens from the registry, dashboard inspection example, and maintenance queue. The village map switches among preset details using native buttons. The registry uses a table on wider layouts and labeled rows on smaller screens.

The Planner shows prewritten figures from the same fictional scenario as the homepage case study. It links back to community coverage and the registry for context. Its native radio buttons and checklist control a temporary demo review preview.

The Planner links to the donor report after the review panel. The report uses the same two scenario plans and shows the evidence required to verify service outcomes. The maintenance queue links the WP-003 example to its passport and the donor report.

The dashboard and operations navigation link to Microcredit. The directory search filters preset profiles by borrower ID, name, or village. Profile `MC-001` shows an open and a repaid loan under the same borrower ID. `MC-002` shows a missed installment. `MC-003` shows an application awaiting staff approval. The loan amounts, balances, and transaction histories are fictional fixtures.

## F10 integration and quality assurance

F10 verified the static export from F09 commit `9992642` with Node.js 24.23.0. Lint, typecheck, and build passed. All eight product routes served their exported HTML with HTTP 200. All 27 distinct link destinations resolved, including page fragments.

| Check | Result |
| --- | --- |
| Responsive layout | Eight routes at 320, 390, 768, 1024, 1440, and 1920 CSS px without horizontal overflow. |
| Keyboard | Skip link, mobile menu and Escape focus return, village selection, WP-003, Planner review, Maintenance, and Impact Report. |
| Accessibility | Axe reported zero WCAG A/AA violations at 390 and 1440 px. Background sampling of the homepage text flagged over gradients and imagery met the applicable contrast thresholds on the reduced-motion view. |
| Static fallback | All eight pages rendered with JavaScript disabled. Dashboard, Planner, and donor report links worked through the static server. |
| Three.js | Play/pause and reduced-motion poster passed. Blocking WebGL showed the poster, and blocking the WebP showed the labeled SVG. |

Two cold loads in local Chrome over loopback used software WebGL and no network throttling. The first scene frame appeared at about 1,234 ms at 1440 px and 864 ms at 390 px. The requested uncompressed JavaScript totaled approximately 1,038 KiB in each sample. The startup layout shift up to the first scene frame was 0.0274 and 0, respectively. These samples describe local startup. Deployed and physical-device performance are unmeasured.

The [compliance notes](rulebook-compliance.md#f10-submission-readiness) record the remaining publication requirements.

## Development milestones

1. **F01, frontend foundation.** Configure the static stack and verification workflow. Deliver a responsive introduction, establish design tokens, and record the Round 1 restrictions and fictional scenario.
2. **F02, brand and design system.** Preview a proposed logo family and a limited set of components on the existing homepage. Define light and dark surface tokens, typography, spacing, and the accessibility conventions for future screens.
3. **F03, homepage core.** Establish the live navigation targets, hero, static illustration, floating cards, benefit strip, and challenge section using the F02 system.
4. **F04, Connected Rural Water Ecosystem.** Add the original, animated Three.js scene, a matching static poster, and accessible motion controls inside the existing hero.
5. **F05, complete homepage.** Add the solution, workflow, features, fictional case study, impact, pricing, final CTA, and footer.
6. **F06, NGO Operations Dashboard.** Add a static dashboard shell and fictional indicators.
7. **F07, Community & Asset Management.** Complete the static coverage screen, registry, and WP-003 passport. Verify the five exported routes and the F07 flows at desktop and mobile widths.
8. **F08, Resource Allocation Planner.** Add the preset comparison, rationale, and local demo review.
9. **F09, Maintenance & Impact.** Add the static inspection queue, donor report, and field evidence indicators.
10. **F10, Integration & Quality Assurance.** Verify the eight-route static demo, accessibility, provenance, and publication readiness.
11. **F11, Deployment & Submission.** Publish the authorized code and static export, verify the four public submission links, and confirm submission.

The official product-build window opens on December 11 at noon Bangladesh time for confirmed finalists.

For Round 1, prioritize clear scope, prominent prototype and fictional data labels, a static build, and easy access for judges.
