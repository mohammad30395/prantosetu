# Project overview

PrantoSetu is a proposed platform for NGOs in Bangladesh to allocate resources equitably, manage community assets, and administer microcredit. The team is entering Aethermind 2026 under Industry and Enterprise Automation. The first demonstration focuses on rural drinking-water infrastructure and illustrates how a water programme could track progress toward [SDG 6, Target 6.1](https://sdgs.un.org/goals/goal6).

## Problem and users

An NGO needs to understand which communities face service gaps and whether existing assets can be restored. Needs assessments, asset records, inspection notes, and repair histories can be held separately. That makes it harder to compare restoring assets with providing new ones and to explain who benefits from each option.

NGO water, sanitation, and hygiene (WASH) programme managers and resource planners are the primary decision-makers. Field officers and maintenance teams would record inspections and follow-up work. Programme leadership could review the rationale for prioritization and use it in reporting.

## Proposed solution and business model

- **AidBalance AI** would map community needs, identify service gaps, and support equitable resource allocation.
- **AssetCare AI** would track tube wells, solar systems, sewing machines, and other community equipment through digital asset passports, inspections, and maintenance histories. Each asset category could use its own condition and service checks.
- **The proposed decision engine** would bring both views together, explain repair-versus-replace recommendations, and show how each proposed plan addresses gaps under a limited budget. NGO staff would review the underlying evidence and make the final decision.

The business model hypothesis is an organizational subscription for NGO programme teams, with optional paid onboarding and training. The initial demonstration uses drinking-water points in rural Bangladesh. The wider asset catalogue and category-specific workflows are proposed capabilities.

The NGO workspace also previews a microcredit programme for individuals in the fictional villages. Staff would assign each borrower a stable ID, review loan applications, and use that ID to find multiple loans and their disbursement and repayment histories. The [microcredit build-phase proposal](proposed-architecture.md#microcredit-build-phase-proposal) describes the records and approval workflow.

## Fictional demo scenario

All figures below are fictional demonstration inputs and illustrative outcomes supplied in the project brief. The plans are fixed examples for later static presentation. Their figures are independent of any working AI system or observed field impact.

| Scenario input | Illustrative value |
| --- | ---: |
| Villages | 5 |
| Households | 800 |
| Existing water points | 33 |
| Functional water points | 24 |
| Broken water points | 9 |
| Available budget | BDT 500,000 |
| Cost per new installation | BDT 50,000 |
| Cost per repair | BDT 10,000 |

| Measure | Conventional illustrative plan | Combined illustrative plan |
| --- | ---: | ---: |
| New installations | 10 | 6 |
| Repairs | 0 | 8 |
| Total cost | BDT 500,000 | BDT 380,000 |
| Remaining budget | BDT 0 | BDT 120,000 |
| Additional functional assets | 10 | 14 |

The illustrative comparison is **24% lower expenditure** and **40% more additional functional assets** for the combined plan. Baseline asset functionality is **72.7% (24 out of 33 water points)**. This describes the operational status of the fictional inventory. Safe drinking-water coverage would require separate evidence about water quality, access, and the population served.
