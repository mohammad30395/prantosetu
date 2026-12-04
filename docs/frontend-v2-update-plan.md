# Frontend V2 update plan

DU_Synapse approved Homepage Design V2.0, supplied as `Unknown-4.png`, and the [updated project brief](PrantoSetu_Project_Brief.pdf) for Aethermind 2026. The reference guides the deep teal and mint hero, ivory module introduction, real DOM overlays, and the later 3D composition. Its AI-generated concept imagery is a design reference. The website uses the existing AI-assisted Three.js water illustration, its browser-captured poster, and the labeled SVG fallback. Codex assisted with U01 frontend and documentation edits. Existing MIT and third-party notices apply as documented.

The homepage brings together Equitable Resource Allocation, Community Asset Management, and Responsible Microcredit Programme Support. SDG Target 1.4 is primary, Target 6.1 and its Indicator 6.1.1 apply to the water programme, and Targets 7.1, 8.3, 8.10, 10.2, and 12.5 are potential contributions. U01 retains the twelve static routes, fictional water and borrower records, local fonts, branding, navigation, and the existing 14-second water-scene visualization and controls. [SDG alignment and pilot evidence](project-overview.md#sdg-alignment-and-proposed-pilot-measures)

| Milestone | Scope |
| --- | --- |
| U01 · SDG Alignment and Homepage Foundation | Establish the SDG hierarchy, homepage introduction, and planning baseline |
| U02 · Integrated 3D Environment | Build the broader fictional village environment |
| U03 · Animated Project Story | Create the predetermined presentation sequence |
| U04 · Homepage Visual Integration | Compose the scene, HTML overlays, visual assets, and responsive fallbacks |
| U05 · Remaining Frontend Consistency | Review the remaining static screens and navigation for consistency |
| U06 · Final Quality and Compliance Audit | Verify accessibility, static export, disclosures, routes, and Round 1 scope |
| U07 · Merge and Production Deployment | Review and publish the verified static export with authorization |

## Connected Community Development Ecosystem

Compose rural Bangladeshi houses and vegetation around agricultural fields and village paths. Place the hand-operated tube well in the foreground, with a rooftop solar system, tailoring workshop and sewing machine, and small rural retail business visible in the village. Illustrative community members, NGO programme support, and restrained resource and asset connection markers would show how the three modules relate. The tailoring and retail scenes would illustrate livelihood opportunities and responsible microcredit programme support.

The future tube well needs a vertical cast-metal pump body, a mechanically plausible pivot joint and long manual handle, and a properly placed outlet and spout. Show the pump on a concrete platform with a water collection container and downward flow from the spout into the container.

| Current boundary | Reuse in later milestones |
| --- | --- |
| `HeroVisual` and `HeroScene` | Keep accessible HTML separate from the canvas, retain motion controls, and generate a new scene-matched poster when the new scene is ready |
| `rural-water-renderer.ts` | Reuse the WebGL lifecycle, pixel budget, resize handling, off-screen and hidden-tab pausing, context recovery, and disposal |
| `create-environment.ts` and `scene-config.ts` | Use scene assembly and camera configuration as the boundaries for new scene objects and the future timeline |
| `create-terrain.ts`, `create-houses.ts`, `create-vegetation.ts`, `scene-meshes.ts`, and `scene-lighting.ts` | Reuse the terrain, paths, rural building and vegetation geometry, instancing, and lighting |
| `create-water-pumps.ts`, `create-water-flow.ts`, `create-water-markers.ts`, and `create-connection-lines.ts` | Reuse or adapt water details and visual cues, checking pump mechanics and keeping marker states tied to fictional presentation beats |

## Proposed 20-second animation

| Time | Presentation beat |
| --- | --- |
| 0–4 seconds | Establish the village and illustrate community needs |
| 4–8 seconds | Highlight resource allocation and links to NGO programme support |
| 8–12 seconds | Highlight asset management through water, solar, and livelihood equipment |
| 12–16 seconds | Show responsible microcredit programme support through tailoring and shop activity |
| 16–20 seconds | Bring the three modules together around intended outcomes under SDG 1.4, then ease back into the opening composition for a seamless loop |

The sequence uses predetermined timing, imagery, and fictional cues. Round 1 remains limited to static frontend content, presentation-only interactions and animation, and documentation. No scene events perform real allocation, asset-status updates, lending, or AI decisions. Pilot results, including income, poverty, and employment measures, require evidence. The official functional build window for confirmed finalists begins December 11, 2026 at noon Bangladesh time. [Round 1 compliance and organizer clarification](rulebook-compliance.md)
