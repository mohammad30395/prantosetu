# PrantoSetu

**An NGO Platform for Equitable Resource Allocation, Community Asset Management, and Microcredit**

*Every resource. Every community. Lasting impact.*

PrantoSetu is team DU_Synapse's entry in **Industry and Enterprise Automation** at the Aethermind 2026 National Innovation Challenge organized by BRAC University Computer Club. The platform's primary alignment is **SDG 1, Target 1.4 (No Poverty)**. The illustrative rural drinking-water programme contributes to the secondary alignment with **SDG 6, Target 6.1 (Clean Water and Sanitation)**. [SDG alignment and proposed pilot measures](docs/project-overview.md#sdg-alignment-and-proposed-pilot-measures)

The three proposed modules work together. Equitable Resource Allocation would help staff assess gaps and compare interventions. Community Asset Management would use digital passports, inspections, and maintenance histories for assets such as water points, solar systems, and sewing machines. Responsible Microcredit Programme Support would help staff track borrowers, loans, disbursements, installments, and repayments.

The [project brief](docs/PrantoSetu_Project_Brief.pdf) explains the workflows, demo figures, proposed implementation, and business model.

[Live Round 1 prototype](https://prantosetu.vercel.app/) · [GitHub repository](https://github.com/mohammad30395/prantosetu)

## Round 1 status

The Round 1 homepage introduces the three modules, the proposed NGO workflow, SDG alignment, and a fictional intervention comparison. Its 20-second Three.js story uses a fictional rural village to illustrate how NGOs could identify needs, coordinate resources, maintain assets, and support livelihoods through responsible microcredit. Three HTML module cards connect to village locations on desktop. The Aid & Assets, Livelihoods, and Resilient Communities sequence depicts intended contributions toward SDG Target 1.4. The hero includes a matching static poster, a full-story text summary, and a keyboard-accessible pause control. The fictional water-programme records remain available through a labeled disclosure. [Frontend plan](docs/frontend-plan.md) · [3D scene guide](docs/hero-3d-scene.md) · [Frontend V2 roadmap](docs/frontend-v2-update-plan.md)

The dashboard links to Community Coverage (`/communities/`), the Asset Registry (`/assets/`), and the WP-003 Digital Asset Passport (`/assets/demo-003/`). The community map shows five fictional villages and switches between preset summaries. The registry distinguishes the full fictional inventory from five sample records. The passport presents a fictional timeline, a QR placeholder, and a proposed field inspection.

The Resource Allocation Planner (`/planner/`) compares the preset new-only and combined plans from the same fictional scenario. It shows assumed unit costs, budget and water-point totals, and field checks for the illustrative plans. The demo review uses temporary UI controls and retains a pending field-verification status.

Maintenance & Interventions (`/maintenance/`) shows an illustrative inspection queue linked to the WP-003 passport. The Impact & Donor Report (`/impact/`) presents projected water-point totals, the combined plan budget, and the field evidence needed for the water programme's secondary SDG Target 6.1.

Microcredit (`/microcredit/`) extends the NGO workspace with a searchable fictional borrower directory. Each borrower has a unique ID and a profile with sample loan applications, balances, installment status, and transaction history. Disbursements and repayments have separate references. The preview uses preset loan records and a principal-only example. The [proposed architecture](docs/proposed-architecture.md#microcredit-build-phase-proposal) describes how a future staff workflow would issue loans and store transactions.

## Stack and repository

The frontend uses the Next.js App Router, React, strict TypeScript, Tailwind CSS, ESLint, and npm. It uses self-hosted Inter and Plus Jakarta Sans fonts. GitHub Actions is configured to verify the frontend with the existing lockfile.

| Path | Purpose |
| --- | --- |
| `frontend/` | Next.js project and npm lockfile |
| `frontend/src/app/` | Root layout, homepage, dashboard, community coverage, and asset pages |
| `frontend/src/components/` | Branding, layout, and reusable UI components |
| `frontend/src/components/landing/` | Homepage navigation, hero, solution, workflow, case study, impact, pricing, and footer |
| `frontend/src/components/operations/` | Shared operations shell, inventory breakdown, and interactive schematic |
| `frontend/src/data/` | Preset fictional scenario and sample assets |
| `frontend/src/components/three/` | Original scene geometry, lighting, animation and renderer lifecycle |
| `frontend/public/branding/` | Proposed SVG logo variants and favicon |
| `frontend/public/illustrations/` | Rendered scene poster and original F03 SVG fallback |
| `frontend/public/fonts/` | Local font assets and their license notices |
| `docs/` | Project, frontend, design, compliance, and architecture documentation |
| `.github/workflows/frontend-ci.yml` | Frontend lint, type checking, and static build |

## Local setup and verification

Use Node.js 24 or later with npm. CI uses Node.js 24.

```sh
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000` for the development preview. To run the verification checks from `frontend/`:

```sh
npm run lint
npm run typecheck
npm run build
```

The production build writes an `index.html` for each route to `frontend/out/`. Serve the export with a static file server that supports directory indexes. With Python 3 installed, run the following from `frontend/` and open `http://127.0.0.1:4173`.

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

The [F10 verification results](docs/frontend-plan.md#f10-integration-and-quality-assurance) record the tested routes, accessibility checks, WebGL fallbacks, and local startup figures.

## Competition compliance

The preliminary mockup window is November 25 through December 5, 2026. Functional product work starts December 11, 2026 at noon Bangladesh time. The preliminary repository is limited to static frontend work and documentation. Backend, databases, APIs, authentication, AI/ML, operational asset management, live GIS, persistent application data, and allocation or budget optimization are outside the preliminary implementation scope. Competition submissions require a public repository created on or after November 25 and a publicly accessible prototype. See the [compliance notes](docs/rulebook-compliance.md).

## AI and third-party tool disclosure

- ChatGPT supported project planning. OpenAI Codex assisted with repository setup, frontend and documentation authoring, original geometry for the 3D scene, the SVG assets, and local verification. The 3D scene and its browser-captured poster are disclosed as an **AI-assisted 3D illustration**. The F03 SVG is labeled **AI-generated SVG illustration** when used. PrantoSetu's Round 1 preview calls no AI service.
- F07 labels its Codex-generated village schematic, tube-well illustration, and QR placeholder in the interface. Its sample asset records and timeline are fictional.
- The supplied AI-generated homepage concept served as an external visual reference. The preview uses the approved fictional figures from the project brief. Asset functionality describes the condition of the sample inventory. Water quality is labeled unverified in the example passport.
- Third-party tooling includes Next.js, React, TypeScript, ESLint, Tailwind CSS, PostCSS, npm, GitHub Actions, Python's static file server, and Playwright with Chromium for local verification. F04 adds the MIT-licensed Three.js `0.187.0` runtime and matching `@types/three` development definitions. FontTools converted the existing Plus Jakarta Sans wordmark glyphs to paths. The two local fonts came from Fontsource under the SIL Open Font License 1.1. See the [design system](docs/design-system.md) for attribution.

## License

This project is licensed under the MIT License.
See the [LICENSE](LICENSE) file for details.

The bundled fonts are covered by the separate SIL Open Font License notices in `frontend/public/fonts/`.
