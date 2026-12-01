import { LandingIcon, type LandingIconName } from "@/components/landing/landing-icon";

const benefits: { icon: LandingIconName; label: string }[] = [
  { icon: "target", label: "Smarter Allocation" },
  { icon: "layers", label: "Longer Asset Life" },
  { icon: "leaf", label: "Lower Operational Cost" },
  { icon: "people", label: "Greater Community Impact" },
];

export function HeroBenefits() {
  return (
    <div className="hero-benefits">
      <p id="hero-benefits-label" className="type-caption text-tone-secondary">Proposed benefits</p>
      <ul aria-labelledby="hero-benefits-label">
        {benefits.map(({ icon, label }) => (
          <li key={label}>
            <LandingIcon name={icon} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
