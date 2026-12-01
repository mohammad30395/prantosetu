import Image from "next/image";
import { HeroInformationCard } from "@/components/landing/hero-information-card";
import { StatusBadge } from "@/components/ui/status-badge";

function WaterPointOverlay() {
  return (
    <svg
      className="water-point-overlay"
      viewBox="0 0 1000 620"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <marker id="water-point-end" viewBox="0 0 12 12" refX="6" refY="6" markerWidth="5" markerHeight="5">
          <circle cx="6" cy="6" r="3" fill="#d0fff0" />
        </marker>
        <g id="water-point-pin">
          <ellipse cy="9" rx="23" ry="6" fill="#4be9ac" fillOpacity=".19" stroke="#bafae4" />
          <path d="M0 7C-3 3-15-12-15-22a15 15 0 1 1 30 0C15-12 3 3 0 7Z" fill="#4be9ac" stroke="#c4ffec" strokeWidth="1.5" />
          <circle cy="-22" r="9" fill="#063b39" />
          <path d="M-4-18h8M0-18v-8m-4 2h8" stroke="#e1fff3" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </defs>
      <g fill="none" stroke="#a1f9da" strokeWidth="2" markerStart="url(#water-point-end)" markerEnd="url(#water-point-end)">
        <path d="M266 365Q362 204 490 278" />
        <path d="M490 278Q649 179 793 328" />
        <path d="M490 278Q541 323 563 468" />
      </g>
      <use href="#water-point-pin" x="266" y="365" />
      <use href="#water-point-pin" x="490" y="278" />
      <use href="#water-point-pin" x="793" y="328" />
    </svg>
  );
}

export function HeroVisual() {
  return (
    <section className="hero-visual" id="prototype" aria-labelledby="prototype-title" tabIndex={-1}>
      <h2 className="sr-only" id="prototype-title">Water-point prototype</h2>

      <div className="hero-scene">
        <Image
          src="/illustrations/rural-water-ecosystem.svg"
          alt="Illustration of a rural Bangladeshi village with tin-roof homes, fields, and shared hand-operated tube wells."
          width={1000}
          height={620}
          loading="eager"
          unoptimized
        />
        <WaterPointOverlay />
      </div>

      <div className="hero-guide" id="prototype-guide" tabIndex={-1}>
        <p className="hero-guide-label">Fictional demo data <span aria-hidden="true">·</span> AI-generated SVG illustration</p>
        <p>Compare the inventory, an example asset passport, and a preset intervention plan.</p>
      </div>

      <div className="hero-cards" role="group" aria-label="Fictional water-point records">
        <HeroInformationCard title="Asset Functionality" icon="water" position="functionality">
          <p className="hero-card-value">72.7%</p>
          <meter min={0} max={100} value={72.7} aria-label="Fictional asset functionality percentage" />
          <p>24 of 33 water points functional</p>
        </HeroInformationCard>

        <HeroInformationCard title="Total Water Points" icon="chart" position="inventory">
          <p className="hero-card-value">33</p>
          <dl className="hero-card-counts">
            <div><dt><StatusBadge status="functional" /></dt><dd>24</dd></div>
            <div><dt><StatusBadge status="broken" /></dt><dd>9</dd></div>
          </dl>
        </HeroInformationCard>

        <HeroInformationCard title="Example Asset Passport" icon="clipboard" position="passport">
          <p className="hero-card-id">WP-003</p>
          <dl className="hero-card-passport">
            <div><dt>Location</dt><dd>Village C</dd></div>
            <div><dt>Condition</dt><dd><StatusBadge status="broken" /></dd></div>
            <div><dt>Inspection</dt><dd>Required</dd></div>
            <div><dt>Water quality</dt><dd><StatusBadge status="unverified" /></dd></div>
          </dl>
        </HeroInformationCard>

        <HeroInformationCard title="Illustrative Intervention Plan" icon="layers" position="plan">
          <ul className="hero-card-plan">
            <li>Repair <strong>8 existing assets.</strong></li>
            <li>Install <strong>6 new water points.</strong></li>
          </ul>
          <p className="hero-card-tag">Preset demo scenario</p>
        </HeroInformationCard>
      </div>
    </section>
  );
}
