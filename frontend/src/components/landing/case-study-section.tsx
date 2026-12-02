import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card } from "@/components/ui/card";

const villages = [
  { name: "A", households: 100, total: 10, functional: 9, broken: 1 },
  { name: "B", households: 200, total: 2, functional: 2, broken: 0 },
  { name: "C", households: 150, total: 10, functional: 2, broken: 8 },
  { name: "D", households: 250, total: 3, functional: 3, broken: 0 },
  { name: "E", households: 100, total: 8, functional: 8, broken: 0 },
];

const plans = [
  {
    title: "New installations only",
    cost: "BDT 500,000",
    costWidth: "100%",
    added: 10,
    addedWidth: "71.4%",
    installations: 10,
    repairs: 0,
    functionalAfter: 34,
    remaining: "BDT 0",
  },
  {
    title: "Illustrative combined plan",
    cost: "BDT 380,000",
    costWidth: "76%",
    added: 14,
    addedWidth: "100%",
    installations: 6,
    repairs: 8,
    functionalAfter: 38,
    remaining: "BDT 120,000",
  },
];

export function CaseStudySection() {
  return (
    <section id="case-study" className="landing-section landing-section-dark section-space" data-surface="dark" aria-labelledby="case-study-title" tabIndex={-1}>
      <Container className="landing-section-inner">
        <SectionHeading
          id="case-study-title"
          eyebrow="Fictional demo scenario"
          title="Same Challenge. Smarter Investment."
          description="Five villages, 800 households, and a BDT 500,000 budget. The example starts with 33 water points, of which 24 are functional and nine are broken."
        />
        <p className="type-body text-tone-secondary">
          The example assumes BDT 50,000 per new water point and BDT 10,000 per repair.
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
          <li><strong>24%</strong><span>lower cost in this example</span></li>
          <li><strong>40%</strong><span>more additional functional water points (14 versus 10)</span></li>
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
              {villages.map(({ name, households, total, functional, broken }) => (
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
