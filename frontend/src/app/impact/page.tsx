import type { Metadata } from "next";
import { OperationsShell } from "@/components/operations/operations-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { combinedPlan, demoAllocationOptions, demoInventory, demoPlanComparison, newInstallationsPlan } from "@/data/demo-scenario";
import { primarySdg, waterSdg } from "@/data/sdg-alignment";
import "@/components/operations/maintenance-impact.css";

export const metadata: Metadata = {
  title: "Impact & Donor Report | PrantoSetu",
  description: "Projected water-point outcomes and evidence needs from the fictional PrantoSetu Round 1 scenario.",
};

export default function Impact() {
  return (
    <OperationsShell
      current="/impact"
      title="Impact & Donor Report"
      description="Illustrative donor briefing from the fictional water-point scenario. All intervention outcomes and costs are projections under preset assumptions."
    >
      <section className="operations-section" aria-labelledby="outcomes-title">
        <h2 id="outcomes-title" className="type-h2">Projected asset outcomes</h2>
        <div className="report-outcomes">
          <div className="report-baseline" data-surface="dark">
            <h3 className="type-h3">Fictional baseline</h3>
            <dl>
              <div>
                <dt>Functional water points</dt>
                <dd>{demoInventory.functional} of {demoInventory.total}</dd>
              </div>
            </dl>
            <p className="type-body-sm text-tone-secondary">The scenario covers {demoInventory.villages} villages and {demoInventory.households} households.</p>
          </div>

          {demoAllocationOptions.map(({ id, label, figures }) => (
            <Card key={id} as="article" className="operations-card report-projection">
              <h3 className="type-h3">Plan {id} · {label}</h3>
              <dl className="operations-detail">
                <div><dt>Projected functional total</dt><dd className="report-total">{figures.functionalAfter}</dd></div>
                <div><dt>Additional functional points</dt><dd>{figures.added}</dd></div>
              </dl>
              <div className="operations-bar" aria-hidden="true">
                <span className="operations-bar-functional" style={{ width: figures.addedWidth }} />
              </div>
              <p className="type-body-sm text-tone-secondary">Assumes {figures.installations} new installations and {figures.repairs} repairs.</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="operations-section" aria-labelledby="donor-budget-title">
        <h2 id="donor-budget-title" className="type-h2">Illustrative budget for donors</h2>
        <Card className="operations-card">
          <dl className="operations-budget">
            <div><dt>Combined plan cost</dt><dd>{combinedPlan.cost}</dd></div>
            <div><dt>Remaining budget</dt><dd>{combinedPlan.remaining}</dd></div>
            <div><dt>Assumed cost difference</dt><dd>{demoPlanComparison.costDifference} less</dd></div>
          </dl>
          <p className="type-body-sm text-tone-secondary">
            Compared with the new-only plan, the combined plan costs {demoPlanComparison.costReduction} less in this scenario.
            It adds {combinedPlan.added} functional water points versus {newInstallationsPlan.added}, an increase of {demoPlanComparison.additionalPointsIncrease}.
          </p>
          <div className="report-links"><Button as="a" href="/planner/" variant="outline">Review Plan Assumptions</Button></div>
        </Card>
      </section>

      <section className="operations-section" aria-labelledby="impact-indicators-title">
        <h2 id="impact-indicators-title" className="type-h2">Secondary SDG Target {waterSdg.target} and field evidence</h2>
        <Card className="operations-card">
          <p className="type-body text-tone-secondary">
            This water-programme report complements PrantoSetu&apos;s primary SDG Target {primarySdg.target} alignment.
            The household count describes the fictional scenario area. Reporting verified access would require evidence
            of water quality, availability, affordability, and accessibility. Indicator {waterSdg.indicator} concerns use
            of safely managed drinking-water services.
          </p>
          <p className="type-body-sm text-tone-secondary">
            A wider pilot under Target {primarySdg.target} would verify household access to basic services for Indicator {primarySdg.indicator}
            {" "}and track remaining service gaps and access to suitable credit.
          </p>
          <dl className="report-indicators">
            <div><dt>Water-point downtime and time to repair</dt><dd>Field records needed</dd></div>
            <div><dt>Water quality and service accessibility</dt><dd>Verification pending</dd></div>
            <div><dt>Households with verified drinking-water access</dt><dd>Field evidence needed</dd></div>
          </dl>
          <div className="report-links"><Button as="a" href="/maintenance/" variant="outline">Review Maintenance Follow-ups</Button></div>
        </Card>
      </section>
    </OperationsShell>
  );
}
