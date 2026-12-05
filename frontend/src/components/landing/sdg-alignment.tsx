import { LandingIcon } from "@/components/landing/landing-icon";
import { primarySdg, secondarySdgTargets } from "@/data/sdg-alignment";

export function SdgAlignment() {
  return (
    <div className="hero-sdg" role="group" aria-label="Proposed Sustainable Development Goal alignment">
      <p className="hero-sdg-chip hero-sdg-primary">
        <LandingIcon name="people" />
        <span>Primary SDG Target {primarySdg.target} — {primarySdg.name}</span>
      </p>
      <div className="hero-sdg-secondary-group">
        <p id="hero-secondary-sdg-title">Secondary SDG Targets</p>
        <ul className="hero-sdg-list" aria-labelledby="hero-secondary-sdg-title" role="list">
          {secondarySdgTargets.map(({ target, description, icon }) => (
            <li className="hero-sdg-chip hero-sdg-secondary" key={target}>
              <LandingIcon name={icon} />
              <span><span className="sr-only">SDG Target </span>{target}<span className="sr-only"> — {description}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
