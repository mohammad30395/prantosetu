# Frontend V2 update plan

DU_Synapse approved Homepage Design V2.0, supplied as `Unknown-4.png`, and the [updated project brief](PrantoSetu_Project_Brief.pdf) for Aethermind 2026. The corrected image guides the deep teal and mint hero, ivory module introduction, three HTML overlays, and intended-outcome sequence. The supplied U03 screenshot served as the implementation baseline for U04. The website uses original AI-assisted Three.js geometry, a browser-rendered poster, and a labeled SVG water-programme fallback. Codex assisted with frontend, scene, and documentation edits. Existing MIT and third-party notices apply as documented.

The homepage brings together Equitable Resource Allocation, Community Asset Management, and Responsible Microcredit Programme Support. The final Round 1 pitch deck (slide 6) lists SDG Target 1.4 as primary and Targets 6.1, 7.1, 8.3, 8.10, 10.2, and 12.5 as secondary proposed contributions. Indicator 1.4.1 guides the basic-service access pilot, and Indicator 6.1.1 applies to the water programme. The prototype retains twelve static routes, fictional records, local fonts, and a predetermined 20-second story. [SDG alignment and pilot evidence](project-overview.md#sdg-alignment-and-proposed-pilot-measures)

| Milestone | Scope |
| --- | --- |
| U01 · SDG Alignment and Homepage Foundation | Establish the SDG hierarchy, homepage introduction, and planning baseline |
| U02 · Integrated 3D Environment | Built the fictional village environment and captured a matching poster |
| U03 · Animated Project Story | Implemented the deterministic five-stage presentation and accessible captions |
| U04 · Homepage Visual Integration | Integrated the three module cards, projected leaders, compact playback strip, intended-impact sequence, and static fallbacks |
| U05 · Remaining Frontend Consistency | Aligned the homepage workflow, proposed features, impact copy, and sample pages with the three modules and SDG Target 1.4 |
| U06 · Final Quality and Compliance Audit | Verified the static export, 12 routes, accessibility, scene playback, disclosures, and Round 1 scope. [Readiness report](round1-submission-readiness.md) |
| U07 · Merge and Production Deployment | Merged U01–U06 and deployed the static export. [GitHub PR #3](https://github.com/mohammad30395/prantosetu/pull/3) |
| U06R · Tree Geometry and SDG Alignment | Corrected instanced vegetation, rendered a matching poster, and aligned the frontend with the final pitch deck. [Scene correction](hero-3d-scene.md#u06r-tree-geometry) |

## Connected Community Development Ecosystem

The expanded scene places the hand-operated tube well in the foreground, a tailoring workshop to its left, a solar-roof house beyond it, and an open village shop to the right. The existing settlement, fields, pond, palms, and shared earthen path connect the locations. Three stylized fictional residents furnish context for the water, tailoring, and retail activities. Reserved connection anchors support future visual storytelling about resource allocation, asset management, and responsible microcredit.

The tube well uses a flanged vertical pump body, a fixed bracket and axle, a curved handle and linked piston rod, and a side spout with a downward outlet. A collection vessel receives a decorative water stream above the drained concrete pad.

| Current boundary | Reuse in later milestones |
| --- | --- |
| `HeroVisual` and `HeroScene` | Compose the accessible module cards, story and controls, intended-impact sequence, and fictional water-programme disclosure. |
| `rural-water-renderer.ts` | Reuse the WebGL lifecycle, pixel budget, resize handling, off-screen and hidden-tab pausing, context recovery, and disposal |
| `hero-overlay-renderer.ts` | Project the named village anchors into the desktop leader layer and drive emphasis and impact pulses from the same rendered story time |
| `create-environment.ts` and `scene-config.ts` | Own layout, camera framing, and named community-support anchors for the U03 timeline |
| `create-terrain.ts`, `create-houses.ts`, `create-vegetation.ts`, `scene-meshes.ts`, and `scene-lighting.ts` | Reuse the terrain, paths, rural building and vegetation geometry, instancing, and lighting |
| `create-water-pumps.ts` and `create-water-flow.ts` | Provide the fixed pivot, moving handle and rod, outlet, and decorative stream |
| `create-solar-system.ts`, `create-tailoring-workshop.ts`, and `create-rural-shop.ts` | Provide named groups for the array, porch light, machine handwheel, workshop, and shop |

## Implemented 20-second animation

| Time | Presentation beat |
| --- | --- |
| 0–4 seconds | Identify Community Needs with an overview and amber location rings |
| 4–8 seconds | Allocate Resources Equitably with light pulses along preset connections |
| 8–12 seconds | Manage and Maintain Community Assets with a connected pump stroke and a solar-to-porch light cue |
| 12–16 seconds | Support Sustainable Livelihoods through a moving sewing machine and cues at the workshop and village shop |
| 16–20 seconds | Empower Communities with a circulation path and intended contributions toward Target 1.4, then ease back to the opening composition |

The sequence uses predetermined timing and fictional cues. The compact caption explains each stage, and the still view includes a full-story summary. Larger screens float the module cards above the village with projected leaders. At smaller widths the cards flow below the scene and playback strip, followed by the intended-impact sequence. Round 1 remains limited to static frontend content, presentation-only interactions and animation, and documentation. Pilot results, including income, poverty, and employment measures, require evidence. The official functional build window for confirmed finalists begins December 11, 2026 at noon Bangladesh time. [Round 1 compliance and organizer clarification](rulebook-compliance.md)
