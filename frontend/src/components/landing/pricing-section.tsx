import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card } from "@/components/ui/card";

const tiers = [
  { name: "Small NGO", monthly: "3,000" },
  { name: "Medium NGO", monthly: "10,000" },
  { name: "Large NGO", monthly: "25,000" },
  { name: "Enterprise / INGO", monthly: null },
];

export function PricingSection() {
  return (
    <section id="pricing" className="landing-section landing-section-tinted section-space" aria-labelledby="pricing-title" tabIndex={-1}>
      <Container className="landing-section-inner">
        <SectionHeading
          id="pricing-title"
          title="Proposed NGO Pricing"
          description="These B2B subscription prices are hypotheses for customer validation. Subscriptions would be paid by organizations, and receiving aid would be free for beneficiaries."
        />
        <ul className="pricing-grid">
          {tiers.map(({ name, monthly }) => (
            <li key={name}>
              <Card className="landing-content-card pricing-card">
                <h3>{name}</h3>
                {monthly ? (
                  <p><span className="pricing-amount">BDT {monthly}</span><span className="type-body-sm text-tone-secondary"> per month</span></p>
                ) : (
                  <p className="pricing-amount">Custom contract</p>
                )}
              </Card>
            </li>
          ))}
        </ul>
        <p className="type-body-sm text-tone-secondary">Proposed add-ons include onboarding, training, integrations, and managed monitoring.</p>
      </Container>
    </section>
  );
}
