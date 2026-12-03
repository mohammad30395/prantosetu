import type { Metadata } from "next";
import { OperationsShell } from "@/components/operations/operations-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  combinedPlan,
  demoAllocationOptions,
  demoBudget,
  demoInventory,
  demoPlanComparison,
  demoUnitCosts,
  newInstallationsPlan,
} from "@/data/demo-scenario";
import { PlannerReview } from "./planner-review";
import "./planner.css";

export const metadata: Metadata = {
  title: "Resource Allocation Planner | PrantoSetu",
  description: "Compare two predefined fictional intervention plans in the PrantoSetu Round 1 prototype.",
};

const baseline = [
  { label: "Villages", value: demoInventory.villages },
  { label: "Households", value: demoInventory.households },
  { label: "Water points", value: demoInventory.total },
  { label: "Functional", value: demoInventory.functional },
  { label: "Broken", value: demoInventory.broken },
];

export default function Planner() {
  return (
    <OperationsShell
      current="/planner"
      title="Resource Allocation Planner"
      description="Compare two preset water-point intervention plans. All budgets, inventory counts, and outcomes are fictional demonstration data."
    >
      <section className="operations-section" aria-labelledby="planner-scenario-title">
        <h2 id="planner-scenario-title" className="type-h2">Scenario and cost assumptions</h2>
        <div className="planner-scenario">
          <div className="planner-budget" data-surface="dark">
            <dl>
              <dt>Illustrative budget</dt>
              <dd>{demoBudget}</dd>
            </dl>
            <dl className="planner-unit-costs type-body-sm">
              <div><dt>Per new installation</dt><dd>{demoUnitCosts.installation}</dd></div>
              <div><dt>Per repair</dt><dd>{demoUnitCosts.repair}</dd></div>
            </dl>
          </div>
          <Card className="operations-card">
            <h3 className="type-h3">Existing water points and communities</h3>
            <dl className="planner-baseline">
              {baseline.map(({ label, value }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </Card>
        </div>
      </section>

      <section className="operations-section" aria-labelledby="planner-comparison-title">
        <h2 id="planner-comparison-title" className="type-h2">Compare the predefined plans</h2>
        <div className="planner-comparison">
          {demoAllocationOptions.map(({ id, label, figures }) => (
            <Card key={id} as="article" className="operations-card planner-plan">
              <h3 className="type-h3"><span>Plan {id}</span>{" "}{label}</h3>
              <dl className="planner-plan-results">
                <div>
                  <dt>Total cost</dt><dd>{figures.cost}</dd>
                </div>
                <div className="planner-plan-meter">
                  <dt>Budget used</dt>
                  <dd>
                    {figures.costWidth}
                    <span className="operations-bar" aria-hidden="true">
                      <span className="operations-bar-functional" style={{ width: figures.costWidth }} />
                    </span>
                  </dd>
                </div>
                <div className="planner-plan-meter">
                  <dt>Additional functional water points</dt>
                  <dd>
                    {figures.added}
                    <span className="operations-bar planner-points-bar" aria-hidden="true">
                      <span className="operations-bar-functional" style={{ width: figures.addedWidth }} />
                    </span>
                  </dd>
                </div>
              </dl>
              <dl className="operations-detail planner-plan-details">
                <div><dt>New installations</dt><dd>{figures.installations}</dd></div>
                <div><dt>Repairs</dt><dd>{figures.repairs}</dd></div>
                <div><dt>Final functional water points</dt><dd>{figures.functionalAfter}</dd></div>
                <div><dt>Remaining budget</dt><dd>{figures.remaining}</dd></div>
              </dl>
            </Card>
          ))}
        </div>
        <div className="planner-differences">
          <p className="type-body-sm text-tone-secondary">Combined plan compared with the new-only plan</p>
          <ul role="list">
            <li><strong>{demoPlanComparison.costReduction} lower cost</strong><span>{demoPlanComparison.costDifference} less in assumed expenditure</span></li>
            <li><strong>{demoPlanComparison.additionalPointsIncrease} more functional water points added</strong><span>{combinedPlan.added} versus {newInstallationsPlan.added}</span></li>
          </ul>
        </div>
      </section>

      <section className="operations-section" aria-labelledby="planner-rationale-title">
        <h2 id="planner-rationale-title" className="type-h2">Rationale and field checks</h2>
        <Card className="operations-card">
          <ul className="planner-rationale" role="list">
            <li>
              <h3>Potential service gaps in Villages B and D</h3>
              <p>New installations may improve access where field teams confirm a service gap and suitable water sources.</p>
            </li>
            <li>
              <h3>Repair assessment in Village C</h3>
              <p>Repairs may return existing points to service if inspections confirm the assets can be restored safely.</p>
            </li>
            <li>
              <h3>Lower expenditure under the preset costs</h3>
              <p>The combined scenario substitutes some new installations with lower-cost repairs. Actual costs, repairability, water quality, safety, capacity, and access require field verification before any intervention.</p>
            </li>
          </ul>
          <div className="planner-links">
            <Button as="a" href="/communities/" variant="outline" size="sm">View Communities</Button>
            <Button as="a" href="/assets/" variant="outline" size="sm">View Asset Registry</Button>
          </div>
        </Card>
      </section>

      <PlannerReview />
      <div><Button as="a" href="/impact/">View Impact Report</Button></div>
    </OperationsShell>
  );
}
