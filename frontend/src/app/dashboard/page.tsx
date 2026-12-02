import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/branding/brand-logo";
import { LandingIcon } from "@/components/landing/landing-icon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MetricCard } from "@/components/ui/metric-card";
import { PrototypeBadge } from "@/components/ui/prototype-badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { combinedPlan, demoBudget, demoVillages } from "@/data/demo-scenario";
import "./dashboard.css";

export const metadata: Metadata = {
  title: "NGO Operations Dashboard | Aid360 AI",
  description: "A static overview of a fictional rural water programme for the Aid360 AI Round 1 prototype.",
};

const metrics = [
  { label: "Total water points", value: "33", icon: "water", supportingText: "Across five fictional villages" },
  { label: "Functional", value: "24", icon: "chart", supportingText: "Operational in the sample inventory" },
  { label: "Broken", value: "9", icon: "wrench", supportingText: "Recorded as out of service" },
  { label: "Asset functionality", value: "72.7%", icon: "target", supportingText: "24 of 33 water points" },
] as const;

export default function Dashboard() {
  return (
    <div className="operations">
      <a className="operations-skip" href="#operations-main">Skip to dashboard</a>
      <header className="operations-header bg-tone-canvas text-tone-primary" data-surface="dark">
        <Link href="/" prefetch={false} aria-label="Aid360 AI home">
          <BrandLogo variant="dark" size="md" decorative />
        </Link>
        <Link className="operations-return" href="/" prefetch={false}>Project homepage</Link>
      </header>

      <div className="operations-shell">
        <nav className="operations-nav" aria-label="Dashboard sections">
          <ul role="list">
            <li><a href="#operations-main"><LandingIcon name="layers" /> Overview</a></li>
            <li><a href="#water-points"><LandingIcon name="water" /> Water points</a></li>
            <li><a href="#village-inventory"><LandingIcon name="people" /> Villages</a></li>
            <li><a href="#planning"><LandingIcon name="clipboard" /> Planning</a></li>
          </ul>
        </nav>

        <main id="operations-main" className="operations-main" tabIndex={-1}>
          <div className="operations-intro">
            <PrototypeBadge />
            <h1 className="type-h1">NGO Operations Dashboard</h1>
            <p className="type-body text-tone-secondary">
              A fictional rural water programme spanning five villages and 800 households in Bangladesh.
            </p>
          </div>

          <section id="water-points" className="operations-section" aria-labelledby="water-points-title" tabIndex={-1}>
            <h2 id="water-points-title" className="type-h2">Water-point inventory</h2>
            <div className="operations-metrics">
              {metrics.map(({ label, value, icon, supportingText }) => (
                <MetricCard key={label} label={label} value={value} icon={<LandingIcon name={icon} />} supportingText={supportingText} />
              ))}
            </div>
            <div className="operations-charts">
              <Card className="operations-card">
                <h3 className="type-h3">Condition breakdown</h3>
                <dl className="operations-breakdown">
                  <div><dt><StatusBadge status="functional" /></dt><dd>24 <span>(72.7%)</span></dd></div>
                  <div><dt><StatusBadge status="broken" /></dt><dd>9 <span>(27.3%)</span></dd></div>
                </dl>
                <div className="operations-bar" aria-hidden="true">
                  <span className="operations-bar-functional" style={{ width: "72.7%" }} />
                  <span className="operations-bar-broken" style={{ width: "27.3%" }} />
                </div>
                <p className="type-body-sm text-tone-secondary">
                  Verified drinking-water access also depends on water quality, availability, and accessibility.
                </p>
              </Card>

              <Card className="operations-card">
                <h3 className="type-h3">Inspection example</h3>
                <dl className="operations-detail">
                  <div><dt>Water point</dt><dd>WP-003, Village C</dd></div>
                  <div><dt>Condition</dt><dd><StatusBadge status="broken" /></dd></div>
                  <div><dt>Follow-up</dt><dd><StatusBadge status="inspection-required" /></dd></div>
                  <div><dt>Water quality</dt><dd><StatusBadge status="unverified" /></dd></div>
                </dl>
              </Card>
            </div>
          </section>

          <section id="village-inventory" className="operations-section" aria-labelledby="village-inventory-title" tabIndex={-1}>
            <h2 id="village-inventory-title" className="type-h2">Water points by village</h2>
            <Card className="operations-card">
              <p className="type-body-sm text-tone-secondary">Bars share a 10-water-point scale.</p>
              <ul className="operations-villages" role="list">
                {demoVillages.map(({ name, households, functional, broken }) => (
                  <li key={name}>
                    <p className="operations-village"><strong>Village {name}</strong><span>{households} households</span></p>
                    <div className="operations-bar" aria-hidden="true">
                      <span className="operations-bar-functional" style={{ width: `${functional * 10}%` }} />
                      <span className="operations-bar-broken" style={{ width: `${broken * 10}%` }} />
                    </div>
                    <p className="operations-village-status">{functional} functional · {broken} broken</p>
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <section id="planning" className="operations-section" aria-labelledby="planning-title" tabIndex={-1}>
            <h2 id="planning-title" className="type-h2">Illustrative planning budget</h2>
            <Card className="operations-card">
              <p className="type-body text-tone-secondary">
                The preset combined plan illustrates {combinedPlan.repairs} repairs and {combinedPlan.installations} new installations.
              </p>
              <dl className="operations-budget">
                <div><dt>Available budget</dt><dd>{demoBudget}</dd></div>
                <div><dt>Illustrative plan cost</dt><dd>{combinedPlan.cost}</dd></div>
                <div><dt>Budget remaining</dt><dd>{combinedPlan.remaining}</dd></div>
              </dl>
              <Button as="a" href="/#case-study" variant="outline">Compare the Example Plans</Button>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
}
