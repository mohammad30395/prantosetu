import { LandingIcon } from "@/components/landing/landing-icon";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section className="landing-section section-space" aria-labelledby="final-cta-title">
      <Container className="landing-section-inner">
        <div className="final-cta" data-surface="dark">
          <SectionHeading
            id="final-cta-title"
            title="Every Resource Deserves a Purpose. Every Community Deserves Lasting Impact."
          />
          <Button as="a" href="/dashboard" size="lg">Explore Interactive Prototype <LandingIcon name="arrow" /></Button>
        </div>
      </Container>
    </section>
  );
}
