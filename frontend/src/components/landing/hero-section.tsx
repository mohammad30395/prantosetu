import { HeroBenefits } from "@/components/landing/hero-benefits";
import { HeroVisual } from "@/components/landing/hero-visual";
import { LandingIcon } from "@/components/landing/landing-icon";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { PrototypeBadge } from "@/components/ui/prototype-badge";

export function HeroSection() {
  return (
    <section id="home" className="landing-hero bg-tone-canvas text-tone-primary" data-surface="dark" aria-labelledby="hero-title" tabIndex={-1}>
      <Container className="landing-hero-grid">
        <div className="landing-hero-copy">
          <p className="hero-eyebrow">
            <LandingIcon name="leaf" />
            AI for Equitable &amp; Sustainable Aid
          </p>

          <h1 className="landing-title type-display" id="hero-title">
            <span>Deliver Aid Smarter.</span>{" "}
            <span className="text-tone-accent">Sustain Impact Longer.</span>
          </h1>

          <p className="hero-description type-body-lg text-tone-primary">
            An intelligent platform for NGOs to allocate resources equitably,
            manage essential assets throughout their lifecycle, and support
            long-term, cost-effective community impact.
          </p>

          <div className="hero-actions">
            <Button as="a" href="#prototype" size="lg">
              Explore Interactive Prototype <LandingIcon name="arrow" />
            </Button>
            <Button as="a" href="#prototype-guide" variant="outline" size="lg">
              How It Works
            </Button>
          </div>
          <PrototypeBadge />

          <HeroBenefits />
        </div>

        <HeroVisual />
      </Container>

      <svg className="hero-transition" viewBox="0 0 1440 36" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 25C210-16 517 7 737 18c222 11 494 27 703-10v28H0Z" fill="currentColor" />
      </svg>
    </section>
  );
}
