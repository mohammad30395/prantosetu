import { LandingIcon, type LandingIconName } from "@/components/landing/landing-icon";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card } from "@/components/ui/card";
import { IconContainer } from "@/components/ui/icon-container";

const features: [LandingIconName, string, string][] = [
  ["target", "Community Need Mapping", "Document basic-service gaps and household needs by community."],
  ["pin", "Equitable Resource Planning", "Compare which communities and service gaps each proposed intervention would serve."],
  ["coins", "Budget-Aware Planning", "Compare costs and remaining budgets under each proposed plan."],
  ["clipboard", "Digital Asset Passport", "Keep each community asset’s condition and intervention history together."],
  ["layers", "Asset Condition Monitoring", "Record breakdowns and flag equipment for inspection."],
  ["wrench", "Repair vs. Replace Planning", "Compare repairs, replacements, and new installations."],
  ["layers", "Maintenance Management", "Track inspections, repair work, and return to service."],
  ["people", "Borrower Record Management", "Keep borrower details and loan history together under a stable ID."],
  ["coins", "Loan Administration", "Record applications, staff decisions, and disbursement references."],
  ["chart", "Repayment Monitoring", "Review scheduled installments, posted repayments, and balances."],
  ["clipboard", "Explainable Decision Support", "Show evidence, assumptions, and trade-offs for officers to review."],
  ["chart", "Impact and Donor Reporting", "Report verified service access, asset performance, and programme outcomes."],
];

export function FeaturesSection() {
  return (
    <section id="features" className="landing-section section-space" aria-labelledby="features-title" tabIndex={-1}>
      <Container className="landing-section-inner">
        <SectionHeading id="features-title" title="Proposed Features" description="Capabilities for the functional build phase." />
        <ul className="feature-grid">
          {features.map(([icon, title, description]) => (
            <li key={title}>
              <Card className="landing-content-card">
                <IconContainer><LandingIcon name={icon} /></IconContainer>
                <h3 className="type-h3">{title}</h3>
                <p className="type-body text-tone-secondary">{description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
