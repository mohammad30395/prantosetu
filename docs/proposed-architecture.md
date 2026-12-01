# Proposed architecture

## F01 implementation

The Next.js App Router compiles the public homepage to static files. The exported HTML, styles, fonts, and framework assets can be served by a plain static host. The preview presents the project introduction and prototype status. CI runs npm dependency installation, linting, TypeScript checks, and the static build.

## Concept for the official build phase

- **NGO workspace.** A browser interface would let programme staff inspect community service gaps, review water point condition, and compare proposed plans. Field teams would enter inspection and maintenance observations with the date and source visible to reviewers.
- **Community and asset records.** A proposed data layer would relate community needs to their water-service infrastructure and preserve asset passports, inspection history, and maintenance history. Organizations would control staff access to their information.
- **Explainable decision support.** A proposed service would combine community needs, asset condition, and available budget to support repair, replacement, and equitable allocation decisions. Reviewers would see the reasons, assumptions, and tradeoffs behind a recommendation and retain approval authority.
- **Audit and reporting.** The system would record which evidence was available when a recommendation was reviewed and which plan NGO staff approved. Reporting would distinguish asset functionality from separately measured water safety and access.

These capabilities are design proposals for the official build phase. Implementation details and technology choices are deferred. The [fictional demo scenario](project-overview.md#fictional-demo-scenario) illustrates the proposed workflow through fixed values.
