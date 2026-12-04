import { HeroVisual } from "@/components/landing/hero-visual";
import { LandingIcon } from "@/components/landing/landing-icon";
import { SdgAlignment } from "@/components/landing/sdg-alignment";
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
            Integrated Community Development Ecosystem
          </p>

          <h1 className="landing-title type-display" id="hero-title">
            <span>Deliver Aid Smarter.</span>{" "}
            <span className="text-tone-accent">Empower Communities Longer.</span>
          </h1>

          <p className="hero-description type-body-lg text-tone-primary">
            An integrated platform for NGOs to support equitable resource allocation,
            community asset management, and responsible microcredit programmes
            for sustainable livelihoods in rural Bangladesh.
          </p>

          <SdgAlignment />

          <div className="hero-actions">
            <Button as="a" href="/dashboard" size="lg">
              Explore Interactive Prototype <LandingIcon name="arrow" />
            </Button>
            <Button as="a" href="#how-it-works" variant="outline" size="lg">
              How It Works
            </Button>
          </div>
          <PrototypeBadge />
        </div>

        <HeroVisual />
      </Container>

      <svg className="hero-transition" viewBox="0 0 1440 36" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 25C210-16 517 7 737 18c222 11 494 27 703-10v28H0Z" fill="currentColor" />
      </svg>
    </section>
  );
}
