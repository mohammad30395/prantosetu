import { LandingIcon, type LandingIconName } from "@/components/landing/landing-icon";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card } from "@/components/ui/card";
import { IconContainer } from "@/components/ui/icon-container";

const features: [LandingIconName, string, string][] = [
  ["target", "Community Need Mapping", "Document service gaps and household needs by community."],
  ["clipboard", "Digital Asset Passport", "Keep each community asset’s condition and intervention history together."],
  ["layers", "Asset Condition Monitoring", "Record breakdowns and identify equipment that needs inspection."],
  ["wrench", "Repair vs. Replace Planning", "Compare repairs, replacements, and new installations."],
  ["coins", "Budget Optimization", "Plan interventions within spending, capacity, and equity constraints."],
  ["layers", "Maintenance Management", "Track inspections, repair work, and return to service."],
  ["people", "Explainable Recommendations", "Show the assumptions and trade-offs that officers need to review."],
  ["chart", "Impact and Donor Reporting", "Report verified service restoration, access, and intervention costs."],
];

export function FeaturesSection() {
  return (
    <section id="features" className="landing-section section-space" aria-labelledby="features-title" tabIndex={-1}>
      <Container className="landing-section-inner">
        <SectionHeading id="features-title" title="Proposed Features" />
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
