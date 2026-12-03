import { LandingIcon } from "@/components/landing/landing-icon";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card } from "@/components/ui/card";
import { IconContainer } from "@/components/ui/icon-container";

export function SolutionSection() {
  return (
    <section id="solution" className="landing-section section-space" aria-labelledby="solution-title" tabIndex={-1}>
      <Container className="landing-section-inner">
        <SectionHeading
          id="solution-title"
          title="From Resource Distribution to Lasting Impact"
          description="PrantoSetu brings community needs and water-point condition into one planning workflow for NGOs in rural Bangladesh."
        />
        <div className="solution-grid">
          <Card as="article" className="landing-content-card">
            <IconContainer><LandingIcon name="target" /></IconContainer>
            <h3 className="type-h3">AidBalance AI</h3>
            <p className="type-body text-tone-secondary">Map community needs, identify service gaps, and prioritize underserved areas.</p>
          </Card>
          <Card as="article" className="landing-content-card">
            <IconContainer><LandingIcon name="wrench" /></IconContainer>
            <h3 className="type-h3">AssetCare AI</h3>
            <p className="type-body text-tone-secondary">Use digital asset passports to track water-point condition, inspections, and maintenance.</p>
          </Card>
        </div>
        <div className="solution-summary" data-surface="dark">
          <IconContainer><LandingIcon name="layers" /></IconContainer>
          <div className="landing-content-card">
            <h3 className="type-h3">Unified Repair vs. Replace and Equitable Resource Allocation</h3>
            <p className="type-body text-tone-secondary">
              The proposed planner would compare inspections, repairs, replacements, and new installations using service gaps,
              asset condition, costs, and the available budget. NGO officers would review the rationale and make the final decision.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
