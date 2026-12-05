# Design system

## Project identity

PrantoSetu's circular mark brings together three people representing equitable resource allocation in growth green (`#49B552`), community asset management in orange (`#F98E2B`), and responsible microcredit in cyan (`#1CA6C6`). The house and four-pane window represent essential services and community infrastructure. The two leaves represent sustainable livelihoods and community resilience. House details use deep green (`#0E5A3C`) on light surfaces and white on dark surfaces.

The team unanimously selected the supplied AI-generated Logo Concept 3. Codex reconstructed and refined the shapes as transparent SVG paths and retained the outlined Plus Jakarta Sans wordmark. The supplied design board served as a reference. Historical materials may still show the former water-droplet logo.

| Asset in `frontend/public/branding/` | Usage |
| --- | --- |
| `logo-primary.svg`, `logo-stacked-dark.svg` | Stacked lockups with the platform descriptor for brand materials |
| `logo-light.svg`, `logo-dark.svg` | Horizontal UI and README lockups with deep green or white Pranto and growth green Setu |
| `logo-symbol.svg` | Standalone full-color mark for light surfaces |
| `logo-monochrome-light.svg`, `logo-monochrome-dark.svg` | Deep green or white marks for single-color use |
| `favicon.svg`, `favicon-48.png` | Approved small-scale circular mark. The root Next.js metadata uses a versioned SVG URL and a PNG fallback for browsers with limited SVG icon support. |

Use `BrandLogo` at `sm`, `md`, or `lg` for nominal heights of 28, 36, or 48 px. Preserve the aspect ratio and allow clear space around the shape. Choose the variant for the underlying surface. The component supplies “PrantoSetu” as its accessible name. Use `decorative` when adjacent content already conveys the identity.

## Colors and surfaces

The core Tailwind theme keeps `--color-hero` `#022324`, `--color-teal` `#063B39`, `--color-accent` `#4BE9AC`, `--color-background` `#F7F7EF`, `--color-text-dark` `#092B30`, and `--color-text-light` `#FFFFFF`. Components use the semantic `--tone-*` tokens. Light is the default surface. Use `data-surface="dark"` on a dark section and `data-surface="light"` to restore the light palette within it.

| Semantic token suffix | Light | Dark |
| --- | --- | --- |
| `canvas` | `#F7F7EF` | `#022324` |
| `surface` | `#EDF2EC` | `#063B39` |
| `elevated` | `#FFFFFF` | `#104441` |
| `primary` | `#092B30` | `#FFFFFF` |
| `secondary` | `#39565B` | `#C3D7D3` |
| `muted` | `#526B6C` | `#A1BCB6` |
| `border` | `#D6E2DA` | `#28504D` |
| `control-border` | `#637E79` | `#7CA09B` |
| `accent` / `accent-ink` | `#09654F` / `#FFFFFF` | `#4BE9AC` / `#022324` |
| `focus` | `#09654F` | `#4BE9AC` |
| `success` / `success-bg` | `#17643F` / `#E2F5EA` | `#A0EDBC` / `#153B2C` |
| `warning` / `warning-bg` | `#795014` / `#FFF1D5` | `#FFDB8C` / `#493815` |
| `critical` / `critical-bg` | `#9D3238` / `#FCE9E9` | `#FFB7B8` / `#49282D` |
| `info` / `info-bg` | `#255A79` / `#E5F2FA` | `#A8DBF8` / `#173E56` |
| `muted` / `neutral-bg` | `#526B6C` / `#EDF2EF` | `#A1BCB6` / `#193C3A` |
| `disabled` / `disabled-bg` | `#526260` / `#E4EBE6` | `#ACBFB9` / `#29403E` |

Use the soft border for decorative dividers and the control border where the edge identifies a control. Keep paired state text and fills together. Use the accent hover, pressed, and soft tokens for interaction states and quiet highlights.

## Typography

Use Plus Jakarta Sans for the wordmark and headings. Use Inter for body copy, navigation, buttons, tables, captions, asset details, and tabular figures. Both upright Latin variable WOFF2 files are served from `frontend/public/fonts/` with their existing SIL Open Font License 1.1 notices and a `system-ui, sans-serif` fallback. [Inter font distribution](https://fontsource.org/fonts/inter) · [Plus Jakarta Sans font distribution](https://fontsource.org/fonts/plus-jakarta-sans)

| Style | Class | Default size at a 16 px root |
| --- | --- | --- |
| Display heading | `type-display` | 38–70.4 px |
| H1 | `type-h1` | 32–56 px |
| H2 | `type-h2` | 26–40 px |
| H3 | `type-h3` | 20–26 px |
| Body large | `type-body-lg` | 16–18 px |
| Body regular | `type-body` | 16 px |
| Body small | `type-body-sm` | 14 px |
| Caption | `type-caption` | 13 px |
| Eyebrow | `type-eyebrow` | 13 px, bold |
| Metric value | `type-metric` | 32–48 px, tabular figures |

## Spacing and layout

The Tailwind spacing unit is 4 px at the default root size. Use 4, 8, 12, 16, 24, 32, 48, 64, 80, and 96 px as the standard layout increments. `Container` centers content at a maximum of 76 rem with fluid 20–72 px gutters. Section padding grows from 48 to 96 px, card padding from 20 to 32 px, and the header uses 20 px vertical padding with wrapping for narrow widths.

Start with one column. The U04 landing hero splits at 76 rem, with the scene below the hero copy at smaller widths. Let copy wrap and keep decorative effects clear of the text. Controls use a 10 px radius, cards use restrained radii, and status pills use a full radius. Card elevation uses a single low-opacity shadow. Buttons transition background color in 160 ms and honor reduced motion.

In the hero, use a mint fill and dark text for primary SDG Target 1.4. Display the six secondary targets as matching compact chips under a shared label. Let the chips wrap and provide a description for each target for screen readers. The indicators are static labels.

The three module overlays use compact dark teal surfaces, mint-tinted borders, white headings, and restrained blur on wide screens. Their text and the impact labels are HTML. Below the split breakpoint, the cards are ordinary responsive grid items and the leader lines are hidden. Keep the compact step strip and pause control clear of the scene and impact nodes. The impact sequence uses directional paths and restrained mint pulses. Keep the outline control visible and disabled when playback is unavailable. [U04 scene integration](hero-3d-scene.md#u04-reference-aligned-hero)

The site follows the browser color scheme until the visitor chooses a theme. The preference applies before paint, is synchronized across tabs, and affects the dashboard and shared token surfaces. Surfaces with an explicit `data-surface="dark"` retain their dark palette for the village hero and brand headers.

All operations routes use the canvas token for the page, the elevated token for the sidebar and cards, and the surface token for inset controls and table headers. Active routes use the soft accent fill and inset marker. Asset and borrower detail pages highlight their parent route. At 60 rem and wider, the header menu button toggles a persistent browser-local desktop sidebar preference. On narrower screens it controls an inline menu with Escape dismissal and focus return. Without JavaScript the navigation links remain visible.

The Operations Story Dashboard uses crops from the approved village poster as decorative module imagery. The loan-status donut pairs status colors with visible names and counts. The cumulative microcredit plot uses solid and dashed series and a native disclosure for its date and value table. Preset resource allocation bars use separate budget and water-point scales. The charts use fictional fixtures and render in the static HTML.

The homepage showcase uses static local screenshots and native horizontal scrolling. Keyboard and touch navigation remain available, and reduced motion removes smooth scrolling and the workspace sidebar transition.

## Components

| Component | Purpose |
| --- | --- |
| `BrandLogo` | Named or decorative SVG logo with four variants and three sizes |
| `Container` | Centered responsive page gutters |
| `SectionHeading` | H1, H2, or H3 with optional eyebrow and description |
| `Button` | Native action or destination link with four variants and three sizes |
| `Card` | Elevated content surface with optional article semantics |
| `StatusBadge` | Explicit asset state label with a decorative status dot |
| `MetricCard` | Preset value with optional icon, supporting text, status, and fictional-data label |
| `PrototypeBadge` | Visible Round 1 static prototype label |
| `IconContainer` | Decorative icon slot for adjacent labeled content |

Use primary for the main action, secondary for a supporting action, outline for a lighter control with a defined edge, and ghost for low-emphasis inline actions. Sizes have minimum heights of 36, 42, and 48 px. Use a native disabled button where an action is unavailable. Link controls require an actual destination. Hover and pressed states change the surface and keyboard focus uses a 2 px outline with 4 px offset.

| Status | Meaning in a prototype example |
| --- | --- |
| Functional | The asset is marked operational in the scenario. |
| Broken | The asset is marked out of operation in the scenario. |
| Inspection required | The asset condition needs a follow-up inspection. |
| Pending approval | A decision awaits review. |
| Unverified | The scenario lacks confirmation of asset status. |

## Accessibility and milestone scope

Keep heading order meaningful, preserve named landmarks, use native controls, and keep every status label visible in text. Target at least 4.5:1 for ordinary text and 3:1 for large text and essential control boundaries or focus cues. Keep the decorative logo mark silent and give fictional metrics a visible label. [WCAG 2.2 text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG 2.2 non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

The supplied **AI-generated homepage concept** guides F03's deep teal header and split hero, two-tone type, glass-like cards, gentle curve, and ivory challenge section. The image remains an external reference. F03's original `rural-water-ecosystem.svg` is visibly labeled **AI-generated SVG illustration** and uses shapes, field textures, and gradients to depict a fictional village. The large vector forms read differently from the reference's photographic detail. The homepage uses the PrantoSetu wordmark and the approved fictional figures and statuses.

The scene and curved water-point routes are decorative layers except for the illustrated landscape's short alternative text. Data lives in HTML articles and description lists. The translucent cards use a dark scrim, restrained blur, and text labels for condition and quality. Under 64 rem the scene has a reserved aspect ratio and the cards move below it on solid teal surfaces. Icons are decorative when adjacent copy supplies the meaning. The mobile navigation uses a native disclosure and visible focus, and the CTA transitions respect reduced motion.

F04 places the Three.js canvas over a scene-matched WebP inside the same reserved hero area. The desktop gradient blends it into the teal content surface. The canvas is decorative and the landscape description is attached to the poster. The status legend spells out Functional, Inspection required, and Broken, and the scene markers use distinct symbols as well as mint, amber, and red. The compact outline button pauses or resumes the scene with its usual focus ring. [3D scene guide](hero-3d-scene.md)

F05 reuses the surface tokens, heading styles, cards, icons, and buttons throughout the lower homepage. Workflow steps use an ordered list. The fictional comparison pairs decorative bars with readable values and uses a native disclosure for the village baseline table. Impact and pricing headings identify the indicators and prices as proposals.
