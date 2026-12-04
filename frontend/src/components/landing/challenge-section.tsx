import { LandingIcon, type LandingIconName } from "@/components/landing/landing-icon";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { IconContainer } from "@/components/ui/icon-container";

const challenges: { icon: LandingIconName; title: string; description: string }[] = [
  {
    icon: "target",
    title: "Uneven Resource Distribution",
    description: "Fragmented information can make it difficult for NGOs to identify underserved communities and coordinate resource allocation.",
  },
  {
    icon: "wrench",
    title: "Under-maintained Assets",
    description: "Existing water points can lose functionality when inspections, maintenance, and repair needs are not consistently tracked.",
  },
  {
    icon: "coins",
    title: "Higher Operational Cost",
    description: "Purchasing new infrastructure without assessing repairable assets can create avoidable expenditure and reduce the resources available for other communities.",
  },
  {
    icon: "clipboard",
    title: "Fragmented Microcredit Programme Records",
    description: "Disconnected borrower, loan, installment, and repayment records can make responsible microcredit programmes harder to administer and monitor.",
  },
];

export function ChallengeSection() {
  return (
    <section className="landing-challenge" id="problem" aria-labelledby="challenge-title" tabIndex={-1}>
      <Container className="challenge-grid">
        <SectionHeading eyebrow="THE CHALLENGE" title="Why NGOs Need PrantoSetu" id="challenge-title" />

        <ul className="challenge-list">
          {challenges.map(({ icon, title, description }) => (
            <li key={title}>
              <IconContainer><LandingIcon name={icon} /></IconContainer>
              <h3 className="type-h3">{title}</h3>
              <p className="type-body text-tone-secondary">{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
