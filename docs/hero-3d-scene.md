# PrantoSetu 3D scene

## U02 Integrated Community Development Ecosystem

The hero shows one fictional rural Bangladeshi village. A foreground hand pump, a midground solar-roof home, a tailoring workbench on the left, and an open village shop on the right connect through earthen paths. The surrounding houses, crops, palms, and pond reuse the F04 environment. A lower three-quarter camera, warmer directional key, cool fill, and distance haze separate the sites. Three simplified fictional figures depict a water collector, tailor, and shopkeeper.

The pump has a flanged and bolted vertical metal cylinder, upper head, bracket and fixed axle, curved operating lever, and linked piston rod. The side spout bends downward over a hollow vessel beside a drainage channel in the concrete pad. Both the stream and falling drops originate at the open spout rim. The photovoltaic modules follow the tin roof pitch on mounting feet and rails and have individually shaded cell grids, metal frames, and a separate porch light. The workshop has a table, fabric, and modeled machine base, curved arm, needle housing, axle, and handwheel. The open-front shop has shelves, unbranded goods, and a wooden counter.

- `create-environment.ts` assembles the reused terrain, houses, vegetation, and lighting with the new solar, tailoring, shop, and figure modules. `scene-props.ts` batches repeated timber, tin, containers, and figure parts by geometry and material.
- `PumpHandlePivot`, `PumpOperatingHandle`, `PumpPistonLinkage`, `PumpWaterOutlet`, `RooftopSolarArray`, `SolarHousePorchLight`, `TailoringWorkshop`, `SewingMachineHandwheel`, and `VillageMicroenterprise` are named nodes. `CommunitySupportAnchors` groups the five visual anchor points for U03.
- The existing renderer owns one frame loop, DPR limits, cached shadows, resize and visibility handling, teardown, and context recovery. U02 keeps the slow camera drift, subtle connected pump motion, and decorative falling water. The new sequence and module overlays still belong to U03 and U04.
- `community-ecosystem-poster.webp` is a 1200 × 960 browser render of the new scene at its initial camera and time. It shares the hero's scene slot and remains underneath the WebGL canvas. The original SVG emergency graphic is explicitly labeled as a fictional water-programme illustration when the new poster fails.

Codex assisted with the original procedural geometry and integration. The supplied design images guided the composition and corrected tube-well structure. The WebP and verification captures are browser renders from project geometry. The scene uses no external models or textures. The four data cards are available through the fictional water-programme disclosure and do not describe the solar, tailoring, or retail assets. [Round 1 scope](rulebook-compliance.md)

### U02 browser measurements

One cold Chrome context per width loaded the production static export over loopback on an Apple M3 with ANGLE Metal. The update rates sample 30 default-framebuffer submissions after startup. The 390 px viewport emulates touch and a device pixel ratio of 3 with the renderer's mobile cap. These samples describe the test machine. The older F04 measurements below used a separate run.

| CSS viewport | Scene updates/s | First WebGL frame | Draw calls | Triangles | Subresource bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 60.2 | 443 ms | 54 | 217,359 | 1,298,350 |
| 1920 × 1080 | 60.0 | 408 ms | 54 | 217,359 | 1,298,350 |
| 390 × 844 | 35.5 | 313 ms | 54 | 213,799 | 1,298,350 |

Sampling confirmed the new poster appeared before the first live frame. The test covered keyboard pause and resume, off-screen and hidden-document pausing, context loss and restoration, reduced motion, and the WebGL-disabled poster. Physical mobile throughput and hosted performance were outside the scope of U02.

## F04 Connected Rural Water Ecosystem

## Visual design

The F04 hero depicts a fictional rural Bangladeshi village with gently rolling ground, small crop plots, a winding earthen path, a pond, and clusters of modest tin-roof homes. An elevated perspective frames a foreground hand pump between the information cards. Warm sunlight, a cool sky fill, filtered shadows, and distance haze separate the foreground from the village and distant hills. The original reference guides the layout and emphasis. The 3D result is an illustration with stylized geometry.

## Architecture and rendering

- `HeroVisual` owns the prototype anchor and the four accessible HTML cards. `HeroScene` provides the image, disclosure, status legend, and pause control. U01 labels this scene Illustrative Water Programme. [Frontend V2 roadmap](frontend-v2-update-plan.md)
- `rural-water-renderer.ts` owns the WebGL 2 renderer, one animation loop, resize and visibility observers, and context recovery. It imports the environment only on the client. The published still and all essential text are part of the Next.js static export.
- `create-environment.ts` assembles terrain, buildings, vegetation, pumps, markers, and connection lines. The scene uses Three.js `0.187.0` with matching TypeScript definitions, sRGB output, ACES tone mapping, and PCF shadows. [Three.js r187](https://github.com/mrdoob/three.js/releases/tag/r187)

The terrain has vertex colors and a small procedural grain texture. Houses have raised foundations, wall trim, doors, windows, and corrugated roof strips. Palm fronds, bushes, field plants, and canopy clusters add variation. Buildings, repeated roof parts, vegetation, and secondary wells share instanced meshes. The pump has a lever with a fixed pivot, a metal spout, a shallow concrete collection platform, and vessels. Small instances animate falling water. Four representative markers use colors and distinct symbols, with a text legend alongside the scene. The three curved links are decorative.

## Motion and reliability

The 14-second visual cycle blends a settled overview into gentle marker pulses, moving points along the connections, and a brief emphasis on the pump and inspection marker. The camera drifts by a small amount and returns continuously. The lever and droplets use elapsed time. The preset cycle and markers are independent of the figures in the HTML cards.

The static `rural-water-poster.webp` is a 1000 × 620 capture from the initial 3D camera. The visible poster stays in place while the renderer initializes and remains underneath the live canvas. The canvas appears after its first completed render. A failed or unavailable WebGL context and subsequent context loss use the poster. Restoring the context redraws the scene before revealing the canvas. The original SVG remains an emergency asset fallback for a failed poster load.

The canvas stays within the reserved scene dimensions. The lens adapts to the stage aspect ratio to match the poster's cover crop. Layouts below 64 rem place the scene before the data cards. Mobile and tablet rendering caps the pixel ratio at 1.15 and animation at 36 updates per second. The desktop caps are 1.55 and 60. A 1.45 million pixel budget applies in all layouts. Shared materials and a cached shadow map keep the continuous frame workload small.

The button pauses and resumes playback with the keyboard or pointer. Reduced motion uses the still. Rendering pauses off-screen and when the document is hidden. Resize redraws the frame and preserves pause state. Cleanup disconnects observers, cancels callbacks, removes listeners, disposes shared resources, and releases the WebGL context.

## Origin and scope

Codex assisted with the original geometry and code. The local WebP is a browser capture of that geometry. The F03 SVG is labeled as AI-generated if displayed, and the 3D scene or its still is labeled as AI-assisted. The supplied homepage artwork guided the composition. The scene uses no downloaded geometry, photography, footage, or textures. Three.js and the [project](../LICENSE) each use the MIT License. The fonts retain their separate SIL Open Font License notices.

The four HTML cards still present the approved fictional inventory and preset intervention plan. The geography, marker locations, animation and connections serve visual storytelling. The visualization performs no allocation, budget optimization, GIS, data persistence, or AI operations. [Rulebook compliance](rulebook-compliance.md)

## Local measurements

Measured against the production export served by Python on loopback, using headless Google Chrome 158.0.8127.38 on a MacBook Air with Apple M3, 16 GB RAM, and hardware-accelerated ANGLE Metal WebGL 2. The phone and tablet widths used browser emulation on this Mac. Physical mobile GPU and battery performance remain unverified.

Three cold browser contexts and three warm reloads at 1440 × 900 produced the following medians. Poster and canvas visibility were sampled on the first animation frame that observed each layer as visible. The first render used the renderer's timestamp. Layout shift excludes shifts following recent user input.

| Metric | Cold | Warm |
| --- | ---: | ---: |
| Navigation to visible poster | 41 ms | 28 ms |
| Navigation to first successful WebGL render | 302 ms | 204 ms |
| Navigation to visible canvas | 305 ms | 208 ms |
| JavaScript transferred | 1,064,379 B | 0 B |
| Poster transferred | 108,122 B | 0 B |
| Total subresource transfer | 1,283,478 B | 0 B |
| Cumulative layout shift | 0.0000 | 0.0000 |

Transfer sizes are the browser's Resource Timing values for this local uncompressed server. The JavaScript transfer covers the homepage framework and scene assets. The committed WebP file is 107,822 bytes. All startup observations showed the poster before the canvas. Cold and warm Playwright recordings capture this handoff. Timing and recordings cover the tested local conditions.

| Viewport width | Delivered updates/s | Median interval | 95th percentile interval |
| --- | ---: | ---: | ---: |
| 320 CSS px | 36.0 | 33.1 ms | 34.3 ms |
| 390 CSS px | 36.0 | 33.3 ms | 33.7 ms |
| 768 CSS px | 36.0 | 33.2 ms | 33.8 ms |
| 1024 CSS px | 59.9 | 16.7 ms | 17.6 ms |
| 1440 CSS px | 60.0 | 16.6 ms | 17.3 ms |
| 1920 CSS px | 60.0 | 16.7 ms | 17.4 ms |

Each throughput sample used 55 scene frames, tracking submissions to the default WebGL framebuffer. Frames are scheduled against the display refresh, so the 36 Hz cap alternates frame intervals on the test display. The steady renderer reported 65 draw calls and 206,826 triangles at each width. The maximum observed startup layout shift across the six widths was 0.0002 at 1024 CSS px.

The static export passed the six-width content, layout, local asset, and browser console checks. Testing covered the pause button with a keyboard, off-screen pause, a synthetic hidden-document visibility event, and a paused resize. Chromium's WebGL loss extension exercised poster fallback and context restoration. Toggling reduced motion exercised renderer teardown and recreation. WebGL-disabled, reduced-motion, and JavaScript-disabled paths retained the poster and HTML content. Hosted CI and performance on physical mobile devices remain unverified.

The animation recording is 16.28 seconds. The cold and warm recordings are 3.72 and 3.60 seconds. All three were decoded and checked at 1280 × 800. Sampled startup recording frames show the poster and live scene occupying the same area through the handoff. The new pause button measured 16.56:1 for its label and 5.80:1 for its border on the guide background. The three status labels measured 7.83:1 or higher.
