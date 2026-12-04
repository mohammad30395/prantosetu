# Frontend V2 update plan

DU_Synapse approved Homepage Design V2.0, supplied as `Unknown-4.png`, and the [updated project brief](PrantoSetu_Project_Brief.pdf) for Aethermind 2026. The corrected image guides the deep teal and mint hero, ivory module introduction, real HTML overlays, and U02 scene composition. The earlier `Unknown-2.png` is a historical water-focused reference. The website uses original AI-assisted Three.js geometry, a browser-rendered poster, and a labeled SVG water-programme fallback. Codex assisted with frontend, scene, and documentation edits. Existing MIT and third-party notices apply as documented.

The homepage brings together Equitable Resource Allocation, Community Asset Management, and Responsible Microcredit Programme Support. SDG Target 1.4 is primary, Target 6.1 and its Indicator 6.1.1 apply to the water programme, and Targets 7.1, 8.3, 8.10, 10.2, and 12.5 are potential contributions. U02 retains the twelve static routes, fictional water and borrower records, local fonts, branding, navigation, and existing motion controls. The village scene uses subtle ambient motion while the 20-second storyboard remains planned. [SDG alignment and pilot evidence](project-overview.md#sdg-alignment-and-proposed-pilot-measures)

| Milestone | Scope |
| --- | --- |
| U01 · SDG Alignment and Homepage Foundation | Establish the SDG hierarchy, homepage introduction, and planning baseline |
| U02 · Integrated 3D Environment | Built the fictional village environment and captured a matching poster |
| U03 · Animated Project Story | Create the predetermined presentation sequence |
| U04 · Homepage Visual Integration | Compose the scene, HTML overlays, visual assets, and responsive fallbacks |
| U05 · Remaining Frontend Consistency | Review the remaining static screens and navigation for consistency |
| U06 · Final Quality and Compliance Audit | Verify accessibility, static export, disclosures, routes, and Round 1 scope |
| U07 · Merge and Production Deployment | Review and publish the verified static export with authorization |

## Connected Community Development Ecosystem

The expanded scene places the hand-operated tube well in the foreground, a tailoring workshop to its left, a solar-roof house beyond it, and an open village shop to the right. The existing settlement, fields, pond, palms, and shared earthen path connect the locations. Three stylized fictional residents furnish context for the water, tailoring, and retail activities. Reserved connection anchors support future visual storytelling about resource allocation, asset management, and responsible microcredit.

The tube well uses a flanged vertical pump body, a fixed bracket and axle, a curved handle and linked piston rod, and a side spout with a downward outlet. A collection vessel receives a decorative water stream above the drained concrete pad.

| Current boundary | Reuse in later milestones |
| --- | --- |
| `HeroVisual` and `HeroScene` | Keep HTML separate from the canvas. U02 groups the original fictional water data in a disclosure. Three-module overlays are U04 work. |
| `rural-water-renderer.ts` | Reuse the WebGL lifecycle, pixel budget, resize handling, off-screen and hidden-tab pausing, context recovery, and disposal |
| `create-environment.ts` and `scene-config.ts` | Own layout, camera framing, and named community-support anchors for the U03 timeline |
| `create-terrain.ts`, `create-houses.ts`, `create-vegetation.ts`, `scene-meshes.ts`, and `scene-lighting.ts` | Reuse the terrain, paths, rural building and vegetation geometry, instancing, and lighting |
| `create-water-pumps.ts` and `create-water-flow.ts` | Provide the fixed pivot, moving handle and rod, outlet, and decorative stream |
| `create-solar-system.ts`, `create-tailoring-workshop.ts`, and `create-rural-shop.ts` | Provide named groups for the array, porch light, machine handwheel, workshop, and shop |

## Proposed 20-second animation

| Time | Presentation beat |
| --- | --- |
| 0–4 seconds | Establish the village and illustrate community needs |
| 4–8 seconds | Highlight resource allocation and links to NGO programme support |
| 8–12 seconds | Highlight asset management through water, solar, and livelihood equipment |
| 12–16 seconds | Show responsible microcredit programme support through tailoring and shop activity |
| 16–20 seconds | Bring the three modules together around intended outcomes under SDG 1.4, then ease back into the opening composition for a seamless loop |

The sequence uses predetermined timing, imagery, and fictional cues. Round 1 remains limited to static frontend content, presentation-only interactions and animation, and documentation. No scene events perform real allocation, asset-status updates, lending, or AI decisions. Pilot results, including income, poverty, and employment measures, require evidence. The official functional build window for confirmed finalists begins December 11, 2026 at noon Bangladesh time. [Round 1 compliance and organizer clarification](rulebook-compliance.md)
