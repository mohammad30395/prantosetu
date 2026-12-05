# Project overview

PrantoSetu is a proposed platform for NGOs in Bangladesh to allocate resources equitably, manage community assets, and support responsible microcredit programmes. Team DU_Synapse is entering Aethermind 2026 under Industry and Enterprise Automation with SDG Target 1.4 as its primary target. The rural drinking-water scenario illustrates one programme within the wider platform. [Historical project brief](PrantoSetu_Project_Brief.pdf)

## Problem and users

An NGO needs to understand which communities face service gaps and whether existing assets can be restored. Needs assessments, asset records, inspection notes, and repair histories can be held separately. That makes it harder to compare restoring assets with providing new ones and to explain who benefits from each option.

Bangladesh sector sources establish the wider context for water access, sustainable maintenance, and digital reporting. A pilot still needs to test PrantoSetu's specific workflow and adoption assumptions. [Bangladesh evidence and problem hypotheses](../README.md#the-problem)

NGO programme managers and resource planners would compare needs and interventions. Field officers and maintenance teams would record inspections and follow-up work. Microcredit staff would manage borrower records and loan activity. Programme leadership could review the rationale for prioritization and use it in reporting.

## Proposed solution and business model

- **Equitable Resource Allocation** would identify service gaps across communities and compare appropriate interventions within available budgets. NGO staff would review the evidence and make the final decision.
- **Community Asset Management** would track tube wells, solar systems, sewing machines, and other community equipment through digital asset passports, inspections, and maintenance histories. Each asset category could use its own condition and service checks.
- **Responsible Microcredit Programme Support** would help staff review borrower records, administer loans, and track disbursements, installments, and repayments.

The business model hypothesis is an organizational subscription for NGO programme teams, with optional paid onboarding and training. The initial demonstration uses drinking-water points in rural Bangladesh. The wider asset catalogue and category-specific workflows are proposed capabilities.

The NGO workspace also previews a microcredit programme for individuals in the fictional villages. Staff would assign each borrower a stable ID, review loan applications, and use that ID to find multiple loans and their disbursement and repayment histories. The [microcredit build-phase proposal](proposed-architecture.md#microcredit-build-phase-proposal) describes the records and approval workflow.

## SDG alignment and proposed pilot measures

**Primary · SDG 1, Target 1.4 (No Poverty).** The project proposes to improve equitable access to basic services, economic resources, appropriate technology, and financial services including microfinance, with particular attention to poor and vulnerable populations. Resource allocation would address essential-service gaps. Asset management would help keep essential infrastructure reliable over its service life. Responsible microcredit would support access to livelihood finance and economic opportunities. Indicator 1.4.1 concerns the population living in households with access to basic services. [UN Goal 1](https://sdgs.un.org/goals/goal1)

Slide 6 of `PrantoSetu_Round_1_Pitch_Deck_Final.pdf` groups these six targets as secondary. Page 7 of the earlier project brief uses a superseded grouping. The water programme would assess water quality, availability, accessibility, and affordability under Target 6.1. Indicator 6.1.1 concerns the population using safely managed drinking-water services. [UN Goal 6](https://sdgs.un.org/goals/goal6)

| Secondary target | Proposed programme contribution |
| --- | --- |
| 6.1 | Safe drinking-water access |
| 7.1 | Access to affordable, reliable and modern energy services, such as through maintained solar systems |
| 8.3 | Productive activities, entrepreneurship and livelihood development |
| 8.10 | Indirect support for financial-service access through responsible microfinance |
| 10.2 | Social and economic inclusion of underserved communities |
| 12.5 | Waste prevention, reduction and reuse through repair and sustainable asset management |

| Pilot measurement area | Proposed evidence |
| --- | --- |
| Service gaps and reach | Households with identified basic-service gaps, underserved communities reached, and participation of vulnerable groups |
| Verified service access | Household and field verification of access to basic services for Indicator 1.4.1 |
| Asset performance | Functional assets by category, downtime, repair expenditure, and verification of restored service |
| Responsible microcredit | Access to suitable credit, programme participation, loan records, installments, and repayments |

These are proposed project-level pilot measures. They establish no measured SDG outcomes, national poverty reduction, or UN endorsement.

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
