import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";

const workflow = [
  ["Assess Community Needs", "Identify gaps in basic services, needs for community assets, and opportunities to support livelihoods."],
  ["Plan Equitable Interventions", "Compare proposed interventions within available programme budgets and consider which needs each option would meet."],
  ["Manage Community Assets", "Maintain digital passports and track condition, inspections, maintenance, repair, and replacement needs."],
  ["Support Responsible Microcredit", "Keep borrower records, review loan records, and track installments and repayments."],
  ["Human Review and Programme Delivery", "NGO officers would review proposed actions, confirm assumptions, and oversee programme delivery."],
  ["Monitor and Verify Community Impact", "Use field evidence to track service access, asset performance, inclusion, and livelihood support."],
];

export function WorkflowSection() {
  return (
    <section id="how-it-works" className="landing-section landing-section-tinted section-space" aria-labelledby="workflow-title" tabIndex={-1}>
      <Container className="landing-section-inner">
        <SectionHeading
          id="workflow-title"
          title="How It Works"
          description="PrantoSetu proposes one workflow for resource allocation, community assets, and responsible microcredit."
        />
        <ol className="workflow-list">
          {workflow.map(([title, description], index) => (
            <li key={title} className="landing-content-card">
              <span className="workflow-step" aria-hidden="true">{index + 1}</span>
              <h3 className="type-h3">{title}</h3>
              <p className="type-body text-tone-secondary">{description}</p>
            </li>
          ))}
        </ol>
        <div><Button as="a" href="#case-study" variant="outline">Compare the Water Programme Plans</Button></div>
      </Container>
    </section>
  );
}
