import { LandingIcon } from "@/components/landing/landing-icon";
import { additionalSdgTargets, primarySdg, waterSdg } from "@/data/sdg-alignment";

export function SdgAlignment() {
  return (
    <div className="hero-sdg" role="group" aria-label="Proposed Sustainable Development Goal alignment">
      <ul className="hero-sdg-list">
        <li className="hero-sdg-chip hero-sdg-primary">
          <LandingIcon name="people" />
          <span>Primary SDG Target {primarySdg.target} — {primarySdg.name}</span>
        </li>
        <li className="hero-sdg-chip hero-sdg-secondary">
          <LandingIcon name="water" />
          <span>Secondary SDG Target {waterSdg.target} — {waterSdg.name}</span>
        </li>
      </ul>
      <div className="hero-sdg-additional">
        <p>Broader Development Impact</p>
        <ul className="hero-sdg-list" aria-label="Additional potential SDG targets">
          {additionalSdgTargets.map(({ target, description, icon }) => (
            <li className="hero-sdg-chip hero-sdg-potential" key={target}>
              <LandingIcon name={icon} />
              <span><span className="sr-only">SDG Target </span>{target}<span className="sr-only"> — {description}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
