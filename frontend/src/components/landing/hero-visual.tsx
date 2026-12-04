import { HeroScene } from "@/components/landing/hero-scene";
import { HeroInformationCard } from "@/components/landing/hero-information-card";
import { StatusBadge } from "@/components/ui/status-badge";

export function HeroVisual() {
  return (
    <section className="hero-visual" id="prototype" aria-labelledby="prototype-title" tabIndex={-1}>
      <div className="hero-scene-stage">
        <h2 className="hero-visual-title type-eyebrow" id="prototype-title">Integrated Community Development Ecosystem</h2>
        <HeroScene />
      </div>

      <details className="hero-water-details">
        <summary>Fictional water-programme demo</summary>
        <div className="hero-cards" role="group" aria-label="Fictional water-point records">
          <HeroInformationCard title="Asset Functionality" icon="water">
            <p className="hero-card-value">72.7%</p>
            <meter min={0} max={100} value={72.7} aria-label="Fictional asset functionality percentage" />
            <p>24 of 33 water points functional</p>
          </HeroInformationCard>

          <HeroInformationCard title="Total Water Points" icon="chart">
            <p className="hero-card-value">33</p>
            <dl className="hero-card-counts">
              <div><dt><StatusBadge status="functional" /></dt><dd>24</dd></div>
              <div><dt><StatusBadge status="broken" /></dt><dd>9</dd></div>
            </dl>
          </HeroInformationCard>

          <HeroInformationCard title="Example Asset Passport" icon="clipboard">
            <p className="hero-card-id">WP-003</p>
            <dl className="hero-card-passport">
              <div><dt>Location</dt><dd>Village C</dd></div>
              <div><dt>Condition</dt><dd><StatusBadge status="broken" /></dd></div>
              <div><dt>Inspection</dt><dd>Required</dd></div>
              <div><dt>Water quality</dt><dd><StatusBadge status="unverified" /></dd></div>
            </dl>
          </HeroInformationCard>

          <HeroInformationCard title="Illustrative Intervention Plan" icon="layers">
            <ul className="hero-card-plan">
              <li>Repair <strong>8 existing assets.</strong></li>
              <li>Install <strong>6 new water points.</strong></li>
            </ul>
            <p className="hero-card-tag">Preset demo scenario</p>
          </HeroInformationCard>
        </div>
      </details>
    </section>
  );
}
