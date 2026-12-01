# Frontend plan

## Route plan

| Route | Purpose | Status |
| --- | --- | --- |
| `/` | Project introduction, static water-point prototype, and challenge | F03 landing page core |
| `/dashboard` | NGO programme overview | Proposed |
| `/communities` | Community needs and service gaps | Proposed |
| `/assets` | Water point inventory and maintenance status | Proposed |
| `/assets/[id]` | Digital asset passport and inspection history | Proposed |
| `/planning` | Illustrative repair-versus-replace plans and allocation rationale | Proposed |

The proposed paths are design planning only. Any preliminary screens approved for a later milestone would use static, fictional content and presentation-only interactions. Dynamic data, live maps, and functional workflows belong to the official build phase.

## Visual direction

The supplied homepage reference guides the dark navigation, split hero, mint headline, floating information cards, understated curve, and ivory challenge section. F03 uses an original local SVG depicting rural water infrastructure in Bangladesh. The landscape's stylized vector treatment differs from the reference's photographic texture. The current Aid360 AI wordmark is the F02 brand. See the [design system](design-system.md).

## Landing navigation

| Label | Fragment | Availability |
| --- | --- | --- |
| Home | `#home` | Hero |
| Problem | `#problem` | Challenge section |
| Explore Prototype | `#prototype` | Static hero illustration and fictional information cards |
| How It Works | `#prototype-guide` | Hero CTA to the explanation of what the static preview contains |
| Solution | `#solution` | Planned section |
| How It Works | `#how-it-works` | Planned workflow section |
| Features | `#features` | Planned section |
| Impact | `#impact` | Planned section |

Only the existing fragment targets appear in F03 links. The mobile menu uses a native disclosure, with a client enhancement for Escape and link selection. At 64 rem the hero is split with cards over the scene. Smaller layouts place the illustration after the hero text and the cards in two columns at 34 rem or one below that.

`page.tsx` assembles the header, hero, challenge, and existing footer. `HeroVisual` owns the Water-point prototype target and separates the scene from its decorative markers and HTML cards. In F04 the scene slot can host Three.js while the article cards, anchor target, and responsive layout remain DOM content.

## Development milestones

1. **F01, frontend foundation.** Configure the static stack and verification workflow. Deliver a responsive introduction, establish design tokens, and record the Round 1 restrictions and fictional scenario.
2. **F02, brand and design system.** Preview a proposed logo family and a limited set of components on the existing homepage. Define light and dark surface tokens, typography, spacing, and the accessibility conventions for future screens.
3. **F03, homepage core.** Establish the live navigation targets, hero, static illustration, floating cards, benefit strip, and challenge section using the F02 system.
4. **F04 and F05, later prototype milestones.** Extend the scene and landing page sections within the approved scope for each milestone.
5. **Official build phase.** Implement functional services and connect approved interfaces once the product-build window opens on December 11 at noon Bangladesh time, subject to the competition timetable.

For Round 1, prioritize clear scope, prominent prototype and fictional data labels, a static build, and easy access for judges.
