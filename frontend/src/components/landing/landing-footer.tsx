import { BrandLogo } from "@/components/branding/brand-logo";
import { Container } from "@/components/layout/container";
import { primarySdg } from "@/data/sdg-alignment";

export function LandingFooter() {
  return (
    <footer className="landing-footer" data-surface="dark">
      <Container className="footer-main">
        <div>
          <a href="#home" className="footer-brand"><BrandLogo variant="dark" size="md" /></a>
          <p className="type-body-sm text-tone-secondary">Every resource. Every community. Lasting impact.</p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="footer-links type-body-sm">
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="#case-study">Fictional Case Study</a></li>
            <li><a href="#impact">SDG Alignment · Primary Target {primarySdg.target}</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
