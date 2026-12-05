<picture>
  <source media="(prefers-color-scheme: dark)" srcset="frontend/public/branding/logo-dark.svg">
  <img src="frontend/public/branding/logo-light.svg" alt="PrantoSetu" width="224" height="64">
</picture>

# PrantoSetu

**Intelligent NGO Resource Management for Sustainable Community Development**

*Every resource. Every community. Lasting impact.*

PrantoSetu is an integrated NGO operations platform designed for programme managers, field officers, and microcredit teams serving underserved communities in Bangladesh. It brings equitable resource allocation, community asset management, and responsible microcredit into one workflow, with proposed AI-assisted decision support for staff review.

Developed by Team DU_Synapse for Aethermind 2026.

**[Open the Live Prototype](https://prantosetu.vercel.app/)**

## Project Status

The current release is a static frontend prototype with an Operations Story Dashboard, a five-slide homepage showcase, fictional programme records, and an interactive Three.js village. Operational records, secure staff access, and AI-assisted decision support are proposed for the authorized development phase. The demo runs with local data and presentation-only browser interactions.

![Next.js](https://img.shields.io/badge/Next.js-App_Router-153c3c)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6)
![Three.js](https://img.shields.io/badge/Three.js-r187-153c3c)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-087e8b)
![License: MIT](https://img.shields.io/badge/License-MIT-09654f)
![Status: Static Prototype](https://img.shields.io/badge/Status-Static_Prototype-09654f)
![Primary SDG Target 1.4](https://img.shields.io/badge/Primary_SDG-Target_1.4-c5192d)

## The Problem

NGO teams may track community needs, budgets, asset inspections, and loan records in disconnected places. Staff can struggle to see which communities are underserved, which assets need maintenance, and whether repair would avoid an unnecessary replacement. Fragmented borrower and loan records can make repayment follow-up difficult. PrantoSetu's hypothesis that an integrated workflow would improve these decisions still requires field validation with the intended NGO users.

- **Access to safe water.** In the 2025 Bangladesh MICS, 39.4% of household members with water-quality information used an improved source on premises, available when needed, with no detectable E. coli and arsenic at or below Bangladesh's 50 ppb threshold. [BBS and UNICEF Bangladesh, Table WS.1.8, p. 297](https://www.unicef.org/bangladesh/media/13106/file/Bangladesh%202025%20MICS%20Survey%20Findings%20Report.pdf.pdf#page=297)
- **Asset maintenance.** An April 2026 UNICEF procurement notice sought an operating and maintenance model for small piped water systems serving climate-vulnerable households in Bhola. The notice describes planned work and the need for water-quality monitoring. [UNICEF procurement notice](https://www.ungm.org/Public/Notice/296654)
- **Digital reporting.** PKSF reports that its own digital transformation reduced manual reporting workdays by 85%. This is an organization-specific result. A PrantoSetu pilot would need to measure any change in staff workload independently. [PKSF 2025 annual report, p. 31](https://pksf.org.bd/wp-content/uploads/2026/01/PKSF-Annual-Report__2025.pdf#page=34) · [PKSF digital transformation](https://pksf.org.bd/digital-transformation/)

## Our Solution and Core Modules

PrantoSetu proposes a shared view from needs assessment through delivery and field verification. The prototype shows each module using preset examples.

| Module | Available in the prototype | Proposed capabilities |
| --- | --- | --- |
| **Equitable Resource Allocation** | Five-village needs overview, budget comparison, and a temporary staff review checklist | Map needs, compare equitable interventions within budget, and explain the evidence and trade-offs |
| **Community Asset Management** | Asset registry, WP-003 Digital Asset Passport, fictional QR placeholder, and maintenance queue | Record asset condition and inspections, track the lifecycle, compare repair with replacement, and identify assets through QR links |
| **Responsible Microcredit Programme Support** | Searchable fictional borrower directory, three profiles, and preset loan, installment, disbursement, and repayment histories | Maintain borrower and loan records, track disbursements and installments, and report on repayments |

## Current Implementation

The responsive static export includes 12 routes. Figures and programme outcomes throughout the demo are fictional or illustrative.

- **Operations Story Dashboard.** Review the illustrative water inventory, intervention timeline, and WP-003 field-visit preview. Charts show the fictional loan-status mix, dated cumulative microcredit activity, and separate comparisons of preset spending and additional functional water points.
- **Workspace navigation.** Use the header button to switch between the full desktop sidebar and an icon rail. The browser remembers the desktop preference. On tablet and mobile, the same button opens a compact menu.
- **Homepage showcase.** Explore five examples using the arrow buttons, slide selectors, keyboard, or touch. Each slide links to the corresponding prototype or proposal section. [Explore PrantoSetu in Action](https://prantosetu.vercel.app/#showcase)
- **Light and Dark Mode.** The homepage and workspace follow the system theme until a visitor makes a choice. The browser remembers that choice and synchronizes it across tabs. All workspace routes share the same canvas and sidebar palette.
- **Brand identity.** The community symbol appears across the site and repository. The browser tab uses the approved SVG at a refreshed URL, with a PNG available for older browsers.

![Operations Story Dashboard in Dark Mode with the fictional loan-status donut and cumulative microcredit activity chart](docs/media/workspace-charts.webp)

| Area | Routes |
| --- | --- |
| Landing page | [Home](https://prantosetu.vercel.app/) |
| NGO workspace | [Dashboard](https://prantosetu.vercel.app/dashboard/), [Communities](https://prantosetu.vercel.app/communities/), [Asset Registry](https://prantosetu.vercel.app/assets/), [WP-003 passport](https://prantosetu.vercel.app/assets/demo-003/) |
| Planning and reporting | [Planner](https://prantosetu.vercel.app/planner/), [Maintenance](https://prantosetu.vercel.app/maintenance/), [Impact Report](https://prantosetu.vercel.app/impact/) |
| Microcredit | [Borrower directory](https://prantosetu.vercel.app/microcredit/), [MC-001](https://prantosetu.vercel.app/microcredit/MC-001/), [MC-002](https://prantosetu.vercel.app/microcredit/MC-002/), [MC-003](https://prantosetu.vercel.app/microcredit/MC-003/) |

## Proposed AI Integration

- **Community needs analysis.** Help staff interpret structured community records, identify service gaps, and review evidence of unmet needs.
- **Explainable resource planning.** Help staff review the evidence, assumptions, constraints, and trade-offs behind proposed interventions.
- **Asset maintenance decision support.** Help staff interpret inspection and maintenance records and review repair or replacement options.
- **Programme information assistance.** Help authorized staff find and understand relevant asset, borrower, and programme records within their access permissions.

NGO staff retain review and decision authority. Conventional optimization could evaluate plans against budgets and other constraints. Business rules and data processing would handle validation and recordkeeping. These are separate from AI assistance. Lending decisions remain with staff, and credit scoring and autonomous lending are outside the proposal.

These AI capabilities are proposed for the authorized functional development phase. The current frontend does not execute AI models, call AI APIs, or generate operational recommendations.

## Application Workflow

1. **Assess Community Needs** by identifying service gaps, asset needs, and livelihood opportunities.
2. **Plan Equitable Interventions** by comparing options within the programme budget.
3. **Manage Community Assets** using passports, condition records, and maintenance histories.
4. **Support Responsible Microcredit** through borrower, loan, installment, and repayment records.
5. **Human Review and Programme Delivery** keep decisions and approval with NGO staff.
6. **Monitor and Verify Community Impact** through household and field evidence.

## Interactive 3D Community Ecosystem

The fictional rural Bangladeshi village contains households, vegetation, a hand-operated tube well, a rooftop solar installation, a tailoring workshop, and a retail shop. Three module overlays connect to locations in the scene. The five stages of its predetermined 20-second story are shown below.

| Time | Visual stage |
| --- | --- |
| 0–4 s | Identify Community Needs |
| 4–8 s | Allocate Resources Equitably |
| 8–12 s | Manage and Maintain Community Assets |
| 12–16 s | Support Sustainable Livelihoods |
| 16–20 s | Empower Communities |

**Aid & Assets → Livelihoods → Resilient Communities** depicts intended impact. The animation uses fixed timing and scene geometry. It computes no programme outcomes. A matching poster appears before WebGL loads and serves as the reduced-motion and WebGL fallback. Playback can be paused and resumed. [Scene design and verification](docs/hero-3d-scene.md)

## Illustrative Water Programme

The fictional baseline covers five villages, 800 households, and 33 existing water points. Of those, 24 are functional and nine are broken, giving **72.7% asset functionality**. The preset budget is **BDT 500,000**, with assumed unit costs of **BDT 50,000** for installation and **BDT 10,000** for repair.

| Fictional comparison | New installations only | Combined plan |
| --- | ---: | ---: |
| New installations | 10 | 6 |
| Repairs | 0 | 8 |
| Expenditure | BDT 500,000 | BDT 380,000 |
| Budget remaining | BDT 0 | BDT 120,000 |
| Additional functional water points | 10 | 14 |

Under these assumptions, the combined plan spends **24% less** and adds or restores **40% more** functional points. The figures compare two preset plans. A field assessment would establish whether assets can be repaired and whether households have safe, reliable water access.

## Sustainable Development Goal Alignment

| Classification | Target | Proposed contribution |
| --- | --- | --- |
| **Primary · SDG 1, No Poverty** | **1.4** | Equitable access to basic services, economic resources, appropriate technology, and financial services including microfinance |
| Secondary | 6.1 | Safe drinking-water access |
| Secondary | 7.1 | Affordable, reliable and modern energy access, illustrated through solar |
| Secondary | 8.3 | Livelihoods, productive activities, and small enterprises |
| Secondary | 8.10 | Financial inclusion through responsible microcredit (indirect) |
| Secondary | 10.2 | Social and economic inclusion |
| Secondary | 12.5 | Repair, reuse, and waste prevention |

A pilot would verify household access to basic services for **Indicator 1.4.1** and track service gaps and access to suitable credit. The water programme would separately assess use of safely managed drinking-water services for **Indicator 6.1.1**. Both are evidence requirements for proposed contributions. [SDG and pilot evidence](docs/project-overview.md#sdg-alignment-and-proposed-pilot-measures) · [UN indicator metadata](https://unstats.un.org/sdgs/metadata/)

## Business Model

The proposed B2B model charges NGOs a monthly subscription, with onboarding, training, integrations, and managed monitoring available as potential add-ons. Beneficiaries would access aid without a platform fee. Pricing remains a hypothesis for customer validation.

| Tier | Proposed price |
| --- | --- |
| Small NGO | BDT 3,000 per month |
| Medium NGO | BDT 10,000 per month |
| Large NGO | BDT 25,000 per month |
| Enterprise / INGO | Custom contract |

## Technology Stack and Repository Structure

The frontend uses the Next.js App Router, React, TypeScript, HTML, CSS, Tailwind CSS, and Three.js. Local TypeScript fixtures supply demo data. npm manages dependencies, ESLint checks code, GitHub Actions verifies builds, and Vercel serves the static export.

| Path | Contents |
| --- | --- |
| [`.github/workflows/`](.github/workflows/) | Frontend CI |
| [`docs/`](docs/) | Project, architecture, frontend, verification, and compliance notes |
| [`frontend/`](frontend/) | Next.js application and npm lockfile |
| [`frontend/public/`](frontend/public/) | Local branding, illustrations, fonts, and font notices |
| [`frontend/src/app/`](frontend/src/app/) | Application routes, layout, and styles |
| [`frontend/src/components/`](frontend/src/components/) | Landing and operations UI, with the 3D scene in [`three/`](frontend/src/components/three/) |
| [`frontend/src/data/`](frontend/src/data/) | Fictional records and SDG definitions |
| [`README.md`](README.md) and [`LICENSE`](LICENSE) | Project overview and MIT license |

## Getting Started

Use Node.js 24 or later and npm. CI uses Node.js 24.

```sh
git clone https://github.com/mohammad30395/prantosetu.git
cd prantosetu/frontend
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Build and Verification

From `frontend/`, run the same checks as [Frontend CI](.github/workflows/frontend-ci.yml).

```sh
npm run lint
npm run typecheck
npm run build
```

The build writes the static site to `frontend/out/`, including `index.html`. Serve it using a static HTTP server with directory indexes. The project uses local browser verification for routes, responsive layouts, and scene playback. [Verification notes](docs/round1-submission-readiness.md)

## Development Roadmap

- **Current release.** Responsive static interfaces, an operations dashboard and homepage showcase, a five-stage 3D narrative, fictional demonstrations, and MIT-licensed source and documentation.
- **Proposed functional phase.** Services for secure staff access and persistent programme records, resource planning, explainable AI-assisted decision support, QR-linked asset workflows, and responsible microcredit administration. [Proposed architecture](docs/proposed-architecture.md)

## AI Assistance and Third-Party Tools

| Tool or asset | Use and provenance |
| --- | --- |
| **ChatGPT** | Assisted with product planning and documentation drafts. |
| **OpenAI Codex** | Assisted with frontend implementation, code review, debugging, documentation, SVG illustrations, and the original procedural Three.js geometry. |
| **PrantoSetu logo** | The team approved the AI-generated Logo Concept 3. Codex reconstructed and refined it as SVG and integrated the artwork across the frontend and this README. The generator for the supplied concept is undocumented. |
| **Visual assets** | A supplied AI-generated homepage concept guided the design. Its generator is undocumented. The live scene and its browser-rendered poster are labeled AI-assisted. The dashboard reuses that poster and the homepage showcase uses screenshots of the static demo. The AI-generated SVG fallback, community schematic, asset illustration, and QR mock symbol carry nearby labels. |
| **Demo data** | The water and borrower records are local fictional examples. The prototype runs no AI inference and calls no external AI service. |
| **Libraries and tooling** | Next.js, React, TypeScript, Tailwind CSS, Three.js, PostCSS, npm, ESLint, GitHub Actions, and Vercel support development and release. Playwright and Chromium support browser checks. Python served local builds, FontTools converted wordmark glyphs to paths, and Shields.io provides README badges. |
| **Fonts** | Inter and Plus Jakarta Sans are self-hosted Fontsource distributions. Their [SIL Open Font License notices](frontend/public/fonts/) are bundled separately. |

[Scene provenance](docs/hero-3d-scene.md) · [Design and asset notes](docs/design-system.md)

## Competition Context

DU_Synapse developed PrantoSetu for the **Industry and Enterprise Automation** track of the **Aethermind 2026 National Innovation Challenge**, organized by BRAC University Computer Club. The Round 1 release is the static frontend prototype, aligned primarily with SDG Target **1.4**. [Official rulebook](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf) · [Compliance notes](docs/rulebook-compliance.md)

## Contributors

Project by **DU_Synapse**. Code contributions are credited in the repository history. [GitHub contributors](https://github.com/mohammad30395/prantosetu/graphs/contributors)

## License

[MIT License](LICENSE). Copyright (c) 2026 DU_Synapse.
