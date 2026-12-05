import { BrandLogo } from "@/components/branding/brand-logo";
import { MobileNavigation } from "@/components/landing/mobile-navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const landingLinks = [
  { href: "#home", label: "Home" },
  { href: "#problem", label: "Problem" },
  { href: "#solution", label: "Solution" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#features", label: "Features" },
  { href: "#impact", label: "Impact" },
  { href: "#pricing", label: "Pricing" },
];

function LandingLinks() {
  return (
    <ul className="landing-links">
      {landingLinks.map(({ href, label }) => (
        <li key={href}><a href={href}>{label}</a></li>
      ))}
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
        <p className="landing-descriptor">Integrated NGO<br />Development Platform</p>

        <nav className="desktop-menu" aria-label="Main navigation">
          <LandingLinks />
          <Button as="a" href="/dashboard" size="sm">Explore Prototype</Button>
        </nav>

        <ThemeToggle />
        <MobileNavigation>
          <LandingLinks />
          <Button as="a" href="/dashboard" size="md">Explore Prototype</Button>
        </MobileNavigation>
      </Container>
    </header>
  );
}
