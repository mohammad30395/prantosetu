import { BrandLogo } from "@/components/branding/brand-logo";
import { ChallengeSection } from "@/components/landing/challenge-section";
import { HeroSection } from "@/components/landing/hero-section";
import { LandingHeader } from "@/components/landing/landing-header";
import { Container } from "@/components/layout/container";

export default function Home() {
  return (
    <div className="landing-page">
      <a className="landing-skip" href="#home">Skip to content</a>
      <LandingHeader />
      <main>
        <HeroSection />
        <ChallengeSection />
      </main>
      <footer>
        <Container className="site-footer">
          <BrandLogo variant="light" size="sm" />
          <p className="type-body-sm text-tone-secondary">Every resource. Every community. Lasting impact.</p>
        </Container>
      </footer>
    </div>
  );
}
