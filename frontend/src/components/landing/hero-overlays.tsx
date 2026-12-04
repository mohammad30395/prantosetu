import { LandingIcon, type LandingIconName } from "@/components/landing/landing-icon";
import { moduleAnchors } from "@/components/three/story-config";

const modules = [
  {
    key: "allocation",
    title: "Resource Allocation",
    icon: "pin",
    description: "Find needs, compare options, and plan interventions.",
  },
  {
    key: "assets",
    title: "Asset Management",
    icon: "layers",
    description: "Track, inspect and maintain community assets.",
  },
  {
    key: "microcredit",
    title: "Microcredit",
    icon: "coins",
    description: "Support borrower records, loan administration, and repayment monitoring for livelihoods.",
  },
] as const satisfies ReadonlyArray<{ key: string; title: string; icon: LandingIconName; description: string }>;

const impactNodes = [
  { label: "Aid & Assets", icon: "people" },
  { label: "Livelihoods", icon: "chart" },
  { label: "Resilient Communities", icon: "leaf" },
] as const;

export function HeroModuleCards() {
  return (
    <>
      <svg className="hero-leaders" aria-hidden="true" focusable="false">
        {moduleAnchors.map(anchor => (
          <g key={anchor} data-leader={anchor} visibility="hidden">
            <path fill="none" />
            <circle r="3.5" />
          </g>
        ))}
      </svg>
      <ul className="hero-module-cards" role="list" aria-label="Integrated modules">
        {modules.map(({ key, title, icon, description }, index) => (
          <li className="hero-module-card" key={key} data-module={key} data-scene-anchor={moduleAnchors[index]}>
            <LandingIcon name={icon} />
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export function HeroImpactCycle() {
  return (
    <ol className="hero-impact-cycle" role="list" aria-label="Intended community impact">
      {impactNodes.map(({ label, icon }, index) => (
        <li key={label}>
          <span className="hero-impact-icon"><LandingIcon name={icon} /></span>
          <span>{label}</span>
          {index < impactNodes.length - 1 && (
            <svg className="hero-impact-link" viewBox="0 0 96 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="M2 15Q47 1 93 14m-6-6 6 6-7 5" />
              <path className="hero-impact-pulse" d="M2 15Q47 1 93 14" pathLength="1" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
