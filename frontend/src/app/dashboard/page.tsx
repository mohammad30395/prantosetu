import type { Metadata } from "next";
import { LandingIcon } from "@/components/landing/landing-icon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MetricCard } from "@/components/ui/metric-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { InventoryBreakdown } from "@/components/operations/inventory-breakdown";
import { OperationsShell } from "@/components/operations/operations-shell";
import { demoPassport } from "@/data/demo-assets";
import { combinedPlan, demoBudget, demoInventory, demoVillages } from "@/data/demo-scenario";
import { primarySdg, waterSdg } from "@/data/sdg-alignment";

export const metadata: Metadata = {
  title: "NGO Operations Dashboard | PrantoSetu",
  description: "The PrantoSetu Round 1 workspace previews resource allocation, community assets, and responsible microcredit through fictional examples.",
};

const metrics = [
  { label: "Total water points", value: String(demoInventory.total), icon: "water", supportingText: "Across five fictional villages" },
  { label: "Functional", value: String(demoInventory.functional), icon: "chart", supportingText: "Operational in the sample inventory" },
  { label: "Broken", value: String(demoInventory.broken), icon: "wrench", supportingText: "Recorded as out of service" },
  { label: "Asset functionality", value: demoInventory.functionalShare, icon: "target", supportingText: `${demoInventory.functional} of ${demoInventory.total} water points` },
] as const;

export default function Dashboard() {
  return (
    <OperationsShell
      current="/dashboard"
      title="NGO Operations Dashboard"
      description={`This preview brings together resource allocation, community asset management, and responsible microcredit under primary SDG Target ${primarySdg.target}. The fictional water programme covers ${demoInventory.villages} villages and ${demoInventory.households} households and illustrates service planning under secondary SDG Target ${waterSdg.target}.`}
      sectionNavigation={
        <nav className="operations-section-nav" aria-label="Dashboard sections">
          <ul role="list">
            <li><a href="#operations-main"><LandingIcon name="layers" /> Overview</a></li>
            <li><a href="#water-points"><LandingIcon name="water" /> Water points</a></li>
            <li><a href="#village-inventory"><LandingIcon name="people" /> Villages</a></li>
            <li><a href="#planning"><LandingIcon name="clipboard" /> Planning</a></li>
          </ul>
        </nav>
      }
    >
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
            <InventoryBreakdown />
            <p className="type-body-sm text-tone-secondary">
              Verified drinking-water access also depends on water quality, availability, and accessibility.
            </p>
          </Card>

          <Card className="operations-card">
            <h3 className="type-h3">Inspection example</h3>
            <dl className="operations-detail">
              <div><dt>Water point</dt><dd>{demoPassport.id}, Village {demoPassport.village}</dd></div>
              <div><dt>Condition</dt><dd><StatusBadge status={demoPassport.condition} /></dd></div>
              <div><dt>Follow-up</dt><dd><StatusBadge status={demoPassport.inspection} /></dd></div>
              <div><dt>Water quality</dt><dd><StatusBadge status={demoPassport.waterQuality} /></dd></div>
            </dl>
            <div>
              <Button as="a" href={demoPassport.passportPath} variant="outline" size="sm">View WP-003 Passport</Button>
            </div>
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
          <div className="flex flex-wrap gap-2">
            <Button as="a" href="/planner/">Open Planner</Button>
            <Button as="a" href="/#case-study" variant="outline">Compare the Example Plans</Button>
          </div>
        </Card>
      </section>
      <section className="operations-section" aria-labelledby="microcredit-title">
        <h2 id="microcredit-title" className="type-h2">Microcredit</h2>
        <Card className="operations-card">
          <p className="type-body text-tone-secondary">Look up a fictional borrower, review their loans, and trace disbursements and repayments by transaction ID.</p>
          <div><Button as="a" href="/microcredit/">Open Microcredit</Button></div>
        </Card>
      </section>
    </OperationsShell>
  );
}
