import { BrandLogo } from "@/components/branding/brand-logo";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/ui/metric-card";
import { PrototypeBadge } from "@/components/ui/prototype-badge";

export default function Home() {
  return (
    <>
      <header data-surface="dark" className="bg-tone-canvas">
        <Container className="site-header">
          <BrandLogo variant="dark" />
          <p className="type-caption text-tone-secondary">Aethermind 2026</p>
        </Container>
      </header>

      <main className="flex-1">
        <section data-surface="dark" className="hero bg-tone-canvas text-tone-primary" aria-labelledby="hero-title">
          <Container className="hero-layout section-space">
            <div className="hero-copy">
              <PrototypeBadge />
              <h1 className="type-display" id="hero-title">
                <span className="block">Deliver Aid Smarter.</span>{" "}
                <span className="block text-tone-accent">Sustain Impact Longer.</span>
              </h1>
              <p className="type-body-lg max-w-[35rem] text-tone-secondary">
                An intelligent platform for NGOs to allocate resources equitably,
                manage essential assets throughout their lifecycle, and support
                long-term, cost-effective community impact.
              </p>
              <div>
                <Button as="a" href="#water-point-example" size="lg">
                  View fictional example <span aria-hidden="true">↓</span>
                </Button>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-mark">
                <BrandLogo variant="symbol" size="lg" decorative />
              </div>
            </div>
          </Container>
        </section>

        <section id="water-point-example" className="snapshot section-space" tabIndex={-1} aria-labelledby="snapshot-title">
          <Container className="snapshot-layout">
            <SectionHeading
              id="snapshot-title"
              title="Water-point snapshot"
              description="An illustrative inventory of rural water points in Bangladesh."
            />
            <MetricCard
              label="Asset functionality"
              value="72.7%"
              supportingText="24 of 33 water points"
              status="functional"
              illustrative
            />
          </Container>
        </section>
      </main>

      <footer>
        <Container className="site-footer">
          <BrandLogo variant="light" size="sm" />
          <p className="type-body-sm text-tone-secondary">Every resource. Every community. Lasting impact.</p>
        </Container>
      </footer>
    </>
  );
}
