import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";

const workflow = [
  ["Assess Communities", "Record household needs and available water services."],
  ["Identify Service Gaps", "Find communities with limited or unreliable access."],
  ["Inspect Existing Assets", "Document water-point condition, repairability, and water-quality status."],
  ["Plan Interventions", "Compare inspection, repair, replacement, and new installation options within the budget."],
  ["Human Review", "NGO officers review assumptions and make the final allocation decision."],
  ["Verify and Measure Impact", "Check service restoration and record verified access for the next planning cycle."],
];

export function WorkflowSection() {
  return (
    <section id="how-it-works" className="landing-section landing-section-tinted section-space" aria-labelledby="workflow-title" tabIndex={-1}>
      <Container className="landing-section-inner">
        <SectionHeading
          id="workflow-title"
          title="How It Works"
          description="The illustrative water programme shows how the proposed workflow would connect community assessment to verified service restoration."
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
        <div><Button as="a" href="#case-study" variant="outline">Compare the Example Plans</Button></div>
      </Container>
    </section>
  );
}
