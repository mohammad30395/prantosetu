import { LandingIcon } from "@/components/landing/landing-icon";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { IconContainer } from "@/components/ui/icon-container";

export function SolutionSection() {
  return (
    <section id="solution" className="landing-section solution-section" aria-labelledby="solution-title" tabIndex={-1}>
      <Container className="solution-intro">
        <SectionHeading
          id="solution-title"
          eyebrow="Our platform"
          title="Three Integrated Modules"
          description="Proposed capabilities"
        />
        <div className="solution-grid">
          <article className="landing-content-card">
            <IconContainer><LandingIcon name="target" /></IconContainer>
            <h3 className="type-h3">Equitable Resource Allocation</h3>
            <p className="type-body text-tone-secondary">Identify service gaps across communities and compare appropriate interventions within available budgets.</p>
          </article>
          <article className="landing-content-card">
            <IconContainer><LandingIcon name="layers" /></IconContainer>
            <h3 className="type-h3">Community Asset Management</h3>
            <p className="type-body text-tone-secondary">Keep digital passports and track inspections, condition, maintenance, and the service lifecycle of community assets.</p>
          </article>
          <article className="landing-content-card">
            <IconContainer><LandingIcon name="coins" /></IconContainer>
            <h3 className="type-h3">Responsible Microcredit Programme</h3>
            <p className="type-body text-tone-secondary">Support borrower records, loan administration, disbursement tracking, installments, and repayment monitoring.</p>
          </article>
        </div>
      </Container>
    </section>
  );
}
