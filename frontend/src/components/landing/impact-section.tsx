import { LandingIcon } from "@/components/landing/landing-icon";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { IconContainer } from "@/components/ui/icon-container";

export function ImpactSection() {
  return (
    <section id="impact" className="landing-section section-space" aria-labelledby="impact-title" tabIndex={-1}>
      <Container className="landing-section-inner">
        <SectionHeading
          id="impact-title"
          title="Measuring Water Access and Asset Performance"
          description="PrantoSetu aligns with SDG Target 6.1 through its focus on equitable access to safe, affordable drinking water."
        />
        <div className="impact-grid">
          <div className="impact-target landing-content-card">
            <IconContainer><LandingIcon name="water" /></IconContainer>
            <h3 className="type-h3">From functioning assets to verified access</h3>
            <p className="type-body text-tone-secondary">
              To assess drinking-water access, teams would verify water quality, availability, affordability, and accessibility
              alongside the condition of each water point.
            </p>
            <ul className="impact-list type-body-sm text-tone-secondary">
              <li><strong>Target 6.b</strong> — Include local communities in water-service management.</li>
              <li><strong>Target 12.5</strong> — Extend asset life through safe repair and reuse.</li>
            </ul>
          </div>
          <div className="impact-metrics landing-content-card">
            <h3 className="type-h3">Proposed project indicators</h3>
            <ul className="impact-list type-body text-tone-secondary">
              <li>Functional water points as a share of registered points</li>
              <li>Verified service coverage and underserved households</li>
              <li>Water-point downtime and average time to repair</li>
              <li>Restoration costs compared with replacement costs</li>
              <li>Cost per unit of verified service restored</li>
              <li>Distribution of access improvements across communities</li>
              <li>Water-quality status and community feedback</li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
