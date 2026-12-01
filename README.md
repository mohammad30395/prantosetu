# Aid360 AI

**AI-Powered Equitable Resource Allocation and Sustainable Asset Management Platform for NGOs**

*Every resource. Every community. Lasting impact.*

Aid360 AI is a project for the Aethermind 2026 National Innovation Challenge organized by BRAC University Computer Club. The team is entering **Industry and Enterprise Automation**. The project supports [SDG 6, Target 6.1](https://sdgs.un.org/goals/goal6) through a focus on rural drinking-water infrastructure in Bangladesh.

AidBalance AI covers community needs, service gaps, and equitable resource allocation. AssetCare AI covers the water-asset lifecycle, including digital asset passports, inspections, and maintenance. The proposed innovation combines these concepts in an explainable repair-versus-replace and resource allocation engine for NGO decision-makers.

## Round 1 status

F01 is a static homepage preview and a frontend foundation. The approved fictional water-point scenario and future product capabilities are documented for use in later milestones. See the [project overview](docs/project-overview.md) and [frontend plan](docs/frontend-plan.md).

## Stack and repository

The frontend uses the Next.js App Router, React, strict TypeScript, Tailwind CSS, ESLint, and npm. It uses self-hosted Inter and Plus Jakarta Sans fonts. GitHub Actions is configured to verify the frontend.

| Path | Purpose |
| --- | --- |
| `frontend/` | Next.js project and npm lockfile |
| `frontend/src/app/` | Root layout, homepage, and global styles |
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

The production build writes `out/index.html` and related assets to `frontend/out/`. Serve the export with any static file server. With Python 3 installed, run the following from `frontend/` and open `http://127.0.0.1:4173`.

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

## Competition compliance

The preliminary mockup window is November 25 through December 5, 2026. Functional product work starts December 11, 2026 at noon Bangladesh time. The preliminary repository is limited to static frontend work and documentation. Backend, databases, APIs, authentication, AI/ML, operational asset management, live GIS, persistent application data, and allocation or budget optimization are outside the preliminary implementation scope. Competition submissions require a public repository created on or after November 25 and a publicly accessible prototype. See the [compliance notes](docs/rulebook-compliance.md).

## AI and third-party tool disclosure

- ChatGPT supported project planning. OpenAI Codex assisted with repository setup, frontend and documentation authoring, and local verification. Aid360 AI's Round 1 preview calls no AI service.
- The approved homepage direction came from an AI-generated design concept described in the brief. The artwork is absent from the repository. The page uses original CSS styling and text. The project scenario was supplied in the brief and is fictional.
- Third-party tooling includes Next.js, React, TypeScript, ESLint, Tailwind CSS, PostCSS, npm, GitHub Actions, Python's static file server, and Playwright with Chromium for local verification. The Latin variable font files came from Fontsource and are distributed under the SIL Open Font License 1.1. See the [design system](docs/design-system.md) for font attribution.

## License

Project licensing is pending. The project is intended to use MIT once the copyright attribution is supplied. The bundled fonts are covered by the separate SIL Open Font License notices in `frontend/public/fonts/`.
