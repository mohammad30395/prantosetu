import { BrandLogo } from "@/components/branding/brand-logo";
import { MobileNavigation } from "@/components/landing/mobile-navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

function LandingLinks() {
  return (
    <ul className="landing-links">
      <li><a href="#home" aria-current="page">Home</a></li>
      <li><a href="#problem">Problem</a></li>
    </ul>
  );
}

export function LandingHeader() {
  return (
    <header data-surface="dark" className="landing-header bg-tone-canvas text-tone-primary">
      <Container className="landing-header-inner">
        <a className="landing-brand" href="#home">
          <BrandLogo variant="dark" size="lg" className="landing-logo" />
        </a>
        <p className="landing-descriptor">NGO Resource &amp; Asset<br />Management Platform</p>

        <nav className="desktop-menu" aria-label="Main navigation">
          <LandingLinks />
          <Button as="a" href="#prototype" size="sm">Explore Prototype</Button>
        </nav>

        <MobileNavigation>
          <LandingLinks />
          <Button as="a" href="#prototype" size="md">Explore Prototype</Button>
        </MobileNavigation>
      </Container>
    </header>
  );
}
