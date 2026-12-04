import { LandingIcon } from "@/components/landing/landing-icon";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { IconContainer } from "@/components/ui/icon-container";
import { additionalSdgTargets, primarySdg, waterSdg } from "@/data/sdg-alignment";

export function ImpactSection() {
  return (
    <section id="impact" className="landing-section section-space" aria-labelledby="impact-title" tabIndex={-1}>
      <Container className="landing-section-inner">
        <SectionHeading
          id="impact-title"
          title="Measuring Access to Essential Services"
          description={`Primary SDG Target ${primarySdg.target} — ${primarySdg.name}. PrantoSetu proposes to help poor and vulnerable communities access basic services, economic resources, appropriate technology, and financial services including microfinance.`}
        />
        <div className="impact-grid">
          <div className="impact-target landing-content-card">
            <IconContainer><LandingIcon name="people" /></IconContainer>
            <h3 className="type-h3">How the three modules support access</h3>
            <ul className="impact-list type-body text-tone-secondary">
              <li><strong>Resource allocation</strong> would identify gaps in access to essential resources and services.</li>
              <li><strong>Community asset management</strong> would help keep essential infrastructure reliable over its service life.</li>
              <li><strong>Responsible microcredit</strong> would support access to livelihood finance and economic opportunities.</li>
            </ul>
            <h3 className="type-h3">Secondary SDG Target {waterSdg.target} — {waterSdg.name}</h3>
            <p className="type-body text-tone-secondary">
              The water programme would verify quality, availability, affordability, and accessibility alongside asset condition.
              Indicator {waterSdg.indicator} tracks use of safely managed drinking-water services.
            </p>
          </div>
          <div className="impact-metrics landing-content-card">
            <h3 className="type-h3">Evidence a pilot would collect</h3>
            <ul className="impact-list type-body text-tone-secondary">
              <li>Households with basic-service gaps and underserved communities reached</li>
              <li>Verified access to essential services and inclusion of vulnerable communities</li>
              <li>Functional community assets, downtime, and repair expenditure</li>
              <li>Microcredit participation, loan records, and repayments</li>
            </ul>
            <p className="type-body-sm text-tone-secondary">These are proposed pilot measures. The prototype uses fictional records.</p>
          </div>
        </div>
        <div className="impact-metrics landing-content-card">
          <h3 className="type-h3">Additional potential SDG alignment</h3>
          <ul className="impact-list type-body-sm text-tone-secondary">
            {additionalSdgTargets.map(({ target, description }) => (
              <li key={target}><strong>Target {target}</strong> · {description}</li>
            ))}
          </ul>
          <p className="type-body-sm text-tone-secondary">The solar illustration shows one energy-access use case. The repair example shows how keeping assets in service could reduce waste.</p>
        </div>
      </Container>
    </section>
  );
}
