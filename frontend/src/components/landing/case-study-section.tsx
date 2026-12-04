import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card } from "@/components/ui/card";
import { combinedPlan, demoBudget, demoInventory, demoPlanComparison, demoUnitCosts, demoVillages, newInstallationsPlan } from "@/data/demo-scenario";
import { waterSdg } from "@/data/sdg-alignment";

const plans = [newInstallationsPlan, combinedPlan];

export function CaseStudySection() {
  return (
    <section id="case-study" className="landing-section landing-section-dark section-space" data-surface="dark" aria-labelledby="case-study-title" tabIndex={-1}>
      <Container className="landing-section-inner">
        <SectionHeading
          id="case-study-title"
          eyebrow="Illustrative water-programme case study"
          title="Same Challenge. Smarter Investment."
          description={`A fictional case study for secondary SDG Target ${waterSdg.target}, covering ${demoInventory.villages} villages and ${demoInventory.households} households with an illustrative budget of ${demoBudget}.`}
        />
        <p className="type-body text-tone-secondary">
          The sample starts with {demoInventory.total} water points, {demoInventory.functional} functional and {demoInventory.broken} broken, for {demoInventory.functionalShare} asset functionality.
          {" "}
          The example assumes {demoUnitCosts.installation} per new water point and {demoUnitCosts.repair} per repair.
        </p>
        <div className="plan-grid">
          {plans.map((plan) => (
            <Card key={plan.title} as="article" className="landing-content-card plan-card">
              <h3 className="type-h3">{plan.title}</h3>
              <dl className="plan-metrics">
                <div className="plan-metric">
                  <dt>Plan cost</dt>
                  <dd>{plan.cost}<span className="plan-bar" aria-hidden="true"><span style={{ width: plan.costWidth }} /></span></dd>
                </div>
                <div className="plan-metric">
                  <dt>Additional functional water points</dt>
                  <dd>{plan.added}<span className="plan-bar" aria-hidden="true"><span style={{ width: plan.addedWidth }} /></span></dd>
                </div>
              </dl>
              <dl className="plan-details type-body-sm">
                <div><dt>New installations</dt><dd>{plan.installations}</dd></div>
                <div><dt>Repairs</dt><dd>{plan.repairs}</dd></div>
                <div><dt>Total functional after interventions</dt><dd>{plan.functionalAfter}</dd></div>
                <div><dt>Budget remaining</dt><dd>{plan.remaining}</dd></div>
              </dl>
            </Card>
          ))}
        </div>
        <ul className="case-results" aria-label="Combined plan compared with new installations only">
          <li><strong>{demoPlanComparison.costReduction}</strong><span>lower cost in this example</span></li>
          <li><strong>{demoPlanComparison.additionalPointsIncrease}</strong><span>more additional functional water points ({combinedPlan.added} versus {newInstallationsPlan.added})</span></li>
        </ul>
        <p className="case-note type-body-sm text-tone-secondary">
          The comparison uses preset assumptions. Field decisions require confirmation of repairability, safety, water quality,
          service access, and actual costs. Coverage and the number of people served require separate verification.
        </p>
        <details className="case-baseline">
          <summary>View the fictional village baseline</summary>
          <table className="case-table type-body-sm">
            <caption className="sr-only">Households and water-point condition by village</caption>
            <thead>
              <tr><th scope="col">Village</th><th scope="col">Households</th><th scope="col">Total</th><th scope="col">Functional</th><th scope="col">Broken</th></tr>
            </thead>
            <tbody>
              {demoVillages.map(({ name, households, total, functional, broken }) => (
                <tr key={name}>
                  <th scope="row">{name}</th><td>{households}</td><td>{total}</td><td>{functional}</td><td>{broken}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </Container>
    </section>
  );
}
