# Design system

## Initial color tokens

| Token | Value | Use |
| --- | --- | --- |
| `--color-hero` | `#022324` | Deep teal hero and header surface |
| `--color-teal` | `#063B39` | Secondary teal surface and focus outline on light backgrounds |
| `--color-accent` | `#4BE9AC` | Mint emphasis and focus outline on dark backgrounds |
| `--color-background` | `#F7F7EF` | Ivory lower surfaces |
| `--color-text-dark` | `#092B30` | Primary text on light surfaces |
| `--color-text-light` | `#FFFFFF` | Primary text on dark surfaces |

## Typography and layout

Use Plus Jakarta Sans for headings and the wordmark. Use Inter for body text. Each family falls back to `system-ui, sans-serif`. The prototype stores upright Latin variable WOFF2 files and their SIL Open Font License 1.1 notices in `frontend/public/fonts/`. The files were sourced from version 5.3.0 of each Fontsource distribution and load from the static export. [Inter font distribution](https://fontsource.org/fonts/inter) · [Plus Jakarta Sans font distribution](https://fontsource.org/fonts/plus-jakarta-sans)

Use a centered container with fluid gutters, generous spacing, and responsive heading sizes. Preserve a single H1 and semantic landmarks. Use visible keyboard focus, readable surface and text pairings, and text labels alongside status colors. Navigation, actions, and asset cards should use accessible HTML whenever those components are introduced.

## Approved homepage direction

The brief describes a selected **AI-generated design concept.** Its image file was unavailable for F01. The written direction describes a premium humanitarian enterprise interface with a dark teal navigation and hero, mint accents, and spacious ivory lower sections. The full homepage hero pairs the approved headline and description with a visualization of rural Bangladeshi water infrastructure. Floating asset cards and subtle links between water points support the scene.

F01 applies the palette, wordmark, type, and responsive spacing in a minimal preview. The CSS water-ripple motif is decorative. The future homepage should keep text and controls in HTML and identify any AI-generated illustration as concept artwork.
