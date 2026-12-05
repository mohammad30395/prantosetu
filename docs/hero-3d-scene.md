# PrantoSetu 3D scene

## U06R Tree geometry

The original palm trunk was assembled from three cylinders. Their centers advanced in equal steps while their tilt changed at each step, so adjacent endpoints missed each other by as much as 0.458 scene units sideways. The gaps were present in the opening render before any camera movement. The frond geometry also began away from its origin, above an independently placed trunk. Broadleaf foliage used offset clusters supported by a single trunk, leaving some clusters without visible branches.

The 14 palms and coconut-like trees now share one instanced, continuous tapered trunk geometry. Its bent rings share faces along the full trunk, and each of the 154 frond stems starts inside its crown. The 53 broadleaf trees use the existing tapered cylinder batch for their trunks and 689 branches. Each branch starts on the trunk centerline and ends inside its foliage cluster. All base rings sit below the rendered terrain at the original tree locations. Geometry checks found at least 0.113 scene units of grounding at every base cap. The story animates the camera and programme effects, and the existing vegetation transforms stay fixed through all five stages.

The 1200 × 960 WebP at `frontend/public/illustrations/community-ecosystem-poster.webp` was recaptured from the production renderer's first frame. Its source pixels match the opening live scene before WebP encoding. It serves the startup, reduced-motion, and WebGL fallback states. The legacy water-only illustration uses its own SVG geometry and disclosure.

The static export served 12 routes and 34 internal destinations. Chrome verified stable poster-to-live layout at 320, 390, 768, 1440, and 1920 CSS px, along with playback controls, visibility pausing, context recovery, reduced motion, and the JavaScript-disabled view. A recorded loop advanced through all five stages in 19.92 seconds. Representative Apple M3 measurements were 60.1 updates/s at 1440 px and 35.5 updates/s at emulated 390 px, with 57 startup draw calls and 1.32 MB of cold subresources. An interleaved four-sample comparison against a fresh U07 static export measured desktop first-frame medians of 376 ms before and 392 ms after. Three emulated mobile rechecks had a median of 350 ms. Physical mobile performance was outside the verification.

## U04 Reference-aligned hero

Three HTML cards sit over the right-hand village on wide screens. Resource Allocation links to the community-support anchor, Asset Management to the rooftop solar anchor, and Microcredit to the shop. A compact story strip sits below Aid & Assets, Livelihoods, and Resilient Communities. The sequence illustrates intended outcomes toward Target 1.4. The fictional water-programme details remain in a separate disclosure.

The WebGL loop projects three fixed world coordinates into CSS-pixel positions after rendering. The lightweight SVG leaders use cached scene and card rectangles from resize observations. They account for the renderer's CSS size and hide clipped endpoints and the blended left edge. Updates are throttled against the existing elapsed story time. React receives chapter transitions, while the renderer sets CSS emphasis and dash offsets from the same frame. Pausing or leaving the viewport freezes the canvas, leaders, and impact pulses together.

At 76 rem and above, the cards float in a staggered composition and the impact nodes sit clear of the primary well. At smaller widths, the scene, playback strip, regular module cards, and impact sequence follow the hero copy in flow. The static poster retains the cards, outcome sequence, and full-story summary. With reduced motion or WebGL unavailable, the SVG leaders and animated pulses are absent. The original water-only emergency SVG remains separately labeled.

The opening camera moved slightly closer and angles down enough to favor the four main locations. Desktop framing crops excess sky and blends the left edge into the existing teal. The sun and environmental fill were tuned modestly. The tube well, pump linkage, solar hardware, and livelihood animation remain the U03 models. The updated 1200 × 960 WebP is a browser render of the new opening scene. Codex assisted with geometry in earlier milestones and with the U04 integration and visual verification. No concept image pixels, new third-party assets, or dependencies were added to this composition.

The result follows the approved reference's two-tone hero, staggered cards, mint leaders, and three-node sequence. The scene is a stylized live render. The retained CTAs, visible prototype controls, and separate fictional water disclosure account for the differences in layout from the concept image.

### U04 browser measurements and verification

Chrome rendered the production static export over loopback with Apple M3 ANGLE Metal. Each desktop row reports one cold context. The mobile row reports the median of three cold 390 px contexts with touch and DPR 3 emulated. The update rates were sampled after startup.

| CSS viewport | Scene updates/s | First WebGL frame | Startup draw calls | Startup triangles | Subresource bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 60.0 | 391 ms | 56 | 217,575 | 1,318,085 |
| 1920 × 1080 | 60.0 | 346 ms | 56 | 217,575 | 1,318,085 |
| 390 × 844 | 35.5 | 435 ms | 56 | 214,015 | 1,318,085 |

Mobile first frames ranged from 311 to 457 ms. The two extra cold runs checked the slower startup sample and both sustained 35.5 updates/s. At sampled chapter poses, the 3D scene reached 60 draw calls and 218,767 triangles. The overlays add no WebGL draws.

The opening pose and wrapped 20-second pose produced identical scene pixels. The production browser loop took 19.93 seconds between opening captions, and the 22.56-second WebM decoded across the full loop. All five stages highlighted the expected cards, with all three leaders terminating at their projected anchors. The fixed pump pivot, aligned linkage, and downward spout were verified in the scene.

Chrome checks at 320, 390, 768, 1024, 1280, 1440, and 1920 px showed stable poster-to-live geometry without overlapping cards or controls. The static export served all 12 routes and 34 internal destinations. Keyboard playback, automatic pausing, context recovery, reduced motion, and WebGL-disabled and JavaScript-disabled views passed. The final checks showed no runtime errors, unexpected external requests, or production development indicator. Physical mobile and hosted performance were outside the U04 checks.

## U03 Community Development Story

The existing renderer advances a single elapsed-time clock and samples a 20-second timeline. A five-stage HTML caption changes at four-second boundaries without a live region. Smooth cue weights overlap briefly between beats and return to zero at the seam. The camera interpolates from the U02 overview to a slightly closer water-and-solar view and a wider livelihood view, then returns to the exact opening pose. Narrow screens use smaller camera offsets.

| Time | Visual beat |
| --- | --- |
| 0–4 s | Amber rings identify representative water, household, and livelihood examples. |
| 4–8 s | Mint pulses follow predetermined curves from the support anchor to the well, solar home, workshop, and shop. |
| 8–12 s | The fixed pump pivot supports a wider handle stroke. Its linkage follows the handle pin while the pump body stays fixed. The stream still starts at the downward spout and falls into the vessel. A small roof-to-porch cue and brighter porch light illustrate the solar use case. |
| 12–16 s | The sewing-machine handwheel rotates around its existing axle, driving a small needle stroke. Links and rings emphasize the workshop and shop, with the figures kept in their U02 poses. |
| 16–20 s | A mint circulation path brings the locations together and fades into the opening view. The caption identifies the intended contributions toward Target 1.4. |

The pond uses a subtle material ripple on the same clock. Preset paths and instanced pulses are allocated once. React receives stage changes only, while the scene loop retains its frame caps, pixel budget, cached shadows, and GPU disposal. Pause preserves the current story time. Off-screen and hidden-document pauses, WebGL recovery, and reduced motion use the existing renderer lifecycle. The HTML summary remains available with JavaScript and WebGL disabled. The U02 WebP still matches the opening camera, and the emergency water-programme SVG retains its separate label.

Codex assisted with the code and procedural visual effects. The story adds no external art or dependencies. Round 1 activity remains presentation-only, with the fictional demo records and disclosures preserved. The full floating cards and outcome overlays remain U04 scope. [Round 1 scope](rulebook-compliance.md)

### U03 browser measurements and verification

The production static export was served over loopback. One cold Chrome context per viewport used Apple M3 ANGLE Metal. The update rate uses 30 rendered submissions after startup. The mobile viewport emulated touch and a device pixel ratio of 3 with the scene's existing mobile cap.

| CSS viewport | Scene updates/s | First WebGL frame | Startup draw calls | Startup triangles | Subresource bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 59.9 | 362 ms | 56 | 217,575 | 1,306,067 |
| 1920 × 1080 | 59.9 | 334 ms | 56 | 217,575 | 1,306,067 |
| 390 × 844 | 35.5 | 324 ms | 56 | 214,015 | 1,306,067 |

The sampled desktop chapter views used up to 60 draw calls and 218,767 triangles. The two consecutive browser loops took 19.93 and 20.00 seconds between the opening caption appearances. With the same camera, the scene at zero and at the wrapped 20-second point produced identical raster captures. The 43.08-second, 1280 × 800 browser recording decoded at points spanning both loops.

Chrome verified 12 exported routes and 34 internal destinations. Poster-to-live handoff kept the caption height and disclosure position stable at 320, 390, 768, 1440, and 1920 px. Keyboard pause and resume, off-screen and hidden-document pauses, simulated context loss and recovery, and reduced motion passed. The disabled-WebGL and disabled-JavaScript checks retained the story summary. Blocking the WebP activated the labeled water-programme SVG. Physical mobile and hosted performance were outside the U03 checks.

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
