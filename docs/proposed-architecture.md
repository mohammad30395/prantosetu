# Proposed architecture

## Verified Round 1 baseline

The Next.js App Router exports the preview as static files. The F11 release snapshot at `b38a896` contains the homepage and seven water-programme operations pages. The microcredit extension adds a borrower directory and three fictional borrower profiles. The [frontend plan](frontend-plan.md) describes the screens and records the original F10 route and accessibility checks.

## Concept for the official build phase

- **NGO workspace.** A browser interface would let programme staff inspect basic-service gaps, review asset condition, compare proposed plans, and access a responsible microcredit workspace. Field teams would enter inspection and maintenance observations with the date and source visible to reviewers.
- **Community and asset records.** A proposed data layer would relate community needs to assets such as water points, solar systems, and livelihood equipment. It would preserve asset passports, inspection history, and maintenance history. Organizations would control staff access to their information.
- **Explainable decision support.** A proposed service would combine community needs, asset condition, and available budget to support repair, replacement, and equitable allocation decisions. Reviewers would see the reasons, assumptions, and tradeoffs behind a recommendation and retain approval authority.
- **Audit and reporting.** The system would record the evidence reviewed and the plan NGO staff approved. Proposed reporting for primary SDG Target 1.4 would cover service gaps, verified basic-service access, asset reliability, and microcredit participation. The water programme would record field evidence for secondary Target 6.1 and Indicator 6.1.1 separately from asset functionality. [Pilot measures](project-overview.md#sdg-alignment-and-proposed-pilot-measures)

These capabilities are design proposals for the official build phase. Confirm finalist participation before beginning implementation on or after December 11, 2026 at noon Bangladesh time. The [rulebook compliance notes](rulebook-compliance.md) record the Round 1 scope and the official build window.

## Proposed delivery order and acceptance criteria

The first functional slice would let a field officer record an inspection of the fictional WP-003 asset and a programme manager review the observation. That gives the later planner and report a traceable condition record to reference. Use the [fictional demo scenario](project-overview.md#fictional-demo-scenario) for the walkthrough.

| Order | Existing preview | Acceptance after implementation |
| --- | --- | --- |
| 1. Record and review an inspection | Asset Registry, WP-003 Passport, Maintenance | An authorized field officer submits a dated observation. A programme manager can review the observation and its source from the passport. A user outside the organization is denied access. |
| 2. Compare interventions | Communities, Planner | The reviewer can compare feasible inspection, repair, replacement, and new-installation options using the available evidence and budget. Each option explains its assumptions and shows where evidence is missing. |
| 3. Record a human decision | Planner review panel | An authorized officer records a decision and its rationale. The decision retains the comparison and evidence used at the time. An incomplete field check remains visible to the reviewer. |
| 4. Verify service and report | Maintenance, Impact Report | A service-restoration claim has a field verification record. The report clearly labels forecast figures and separately records evidence for safe drinking-water access. |

The first demo checkpoint is a traceable inspection and review on one asset. Model-based risk prediction remains conditional on suitable data and evaluation. The end-to-end demo uses fictional records, with human decision authority and evidence requirements visible at each step.

## Microcredit build-phase proposal

The first functional workflow would register a borrower, record an application, let authorized staff approve and record a disbursement, and post an installment repayment. The borrower ID would be system-generated, unique across the platform, stable across loans, and kept separate from staff sign-in IDs and personal identifiers. Each loan would reference its borrower ID, and each disbursement, repayment, or reversal would have a unique transaction ID linked to its loan. A borrower statement would show activity across all of their loans.

An authorized approver would record the approved terms before disbursement. Staff would see upcoming and overdue installments and could issue receipts for posted repayments. The system would derive balances and statements from ledger entries, prevent duplicate postings when a request is retried, and record corrections as traceable reversals. Access would be restricted to authorized staff in the borrower's organization, with each financial action attributed to a staff account.

The first acceptance check would reopen a borrower profile after a fresh sign-in and confirm that the same ID shows the application, one disbursement, and one repayment. Retrying the same repayment must leave one ledger entry. Another organization must be unable to read the profile or its transactions. The loan portfolio and water-intervention budget would have separate figures.
