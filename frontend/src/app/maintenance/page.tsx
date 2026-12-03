import type { Metadata } from "next";
import { LandingIcon } from "@/components/landing/landing-icon";
import { OperationsShell } from "@/components/operations/operations-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MetricCard } from "@/components/ui/metric-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { demoPassport } from "@/data/demo-assets";
import { demoInventory } from "@/data/demo-scenario";
import "@/components/operations/maintenance-impact.css";

export const metadata: Metadata = {
  title: "Maintenance & Interventions | PrantoSetu",
  description: "Fictional inspections and maintenance follow-ups in the PrantoSetu Round 1 prototype.",
};

const villageFollowUps = [
  {
    village: "Village A",
    title: "Locate the out-of-service point",
    description: "Match the outage listed in the fictional village inventory to an asset record before arranging an inspection.",
  },
  {
    village: "Village E",
    title: "Prepare routine service checks",
    description: "Plan a field visit to check operation and availability at existing water points.",
  },
];

export default function Maintenance() {
  return (
    <OperationsShell
      current="/maintenance"
      title="Maintenance & Interventions"
      description="Review example inspections and maintenance follow-ups in the fictional rural water-point inventory."
    >
      <section className="operations-section" aria-labelledby="maintenance-summary-title">
        <h2 id="maintenance-summary-title" className="type-h2">Fictional inventory and queue</h2>
        <div className="operations-metrics maintenance-metrics">
          <MetricCard label="Functional water points" value={String(demoInventory.functional)} icon={<LandingIcon name="water" />} />
          <MetricCard label="Broken water points" value={String(demoInventory.broken)} icon={<LandingIcon name="wrench" />} />
          <MetricCard label="Sample follow-ups" value={String(villageFollowUps.length + 1)} icon={<LandingIcon name="clipboard" />} />
        </div>
      </section>

      <section className="operations-section" aria-labelledby="inspection-queue-title">
        <h2 id="inspection-queue-title" className="type-h2">Inspection and maintenance queue</h2>
        <p className="type-body-sm text-tone-secondary">Example follow-ups from the fictional inventory of {demoInventory.total} water points.</p>
        <div className="maintenance-queue">
          <Card as="article" className="operations-card maintenance-queue-item maintenance-priority">
            <p className="type-eyebrow text-tone-accent">{demoPassport.id} · Village {demoPassport.village}</p>
            <h3 className="type-h3">Inspect the reported service interruption</h3>
            <div><StatusBadge status={demoPassport.inspection} /></div>
            <p className="type-body-sm text-tone-secondary">The example record lists the tube well as broken. A site visit would assess its condition and repairability.</p>
            <div><Button as="a" href={demoPassport.passportPath} variant="outline" size="sm">View WP-003 Passport</Button></div>
          </Card>

          {villageFollowUps.map(({ village, title, description }) => (
            <Card key={village} as="article" className="operations-card maintenance-queue-item">
              <p className="type-eyebrow text-tone-accent">{village}</p>
              <h3 className="type-h3">{title}</h3>
              <div><StatusBadge status="follow-up-proposed" /></div>
              <p className="type-body-sm text-tone-secondary">{description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="operations-section" aria-labelledby="restoration-title">
        <h2 id="restoration-title" className="type-h2">Before recording restoration</h2>
        <Card className="operations-card">
          <p className="type-body text-tone-secondary">
            Field teams would document the condition and safety of the asset, then verify water quality and service availability after an intervention.
            The WP-003 example still records its water quality as unverified.
          </p>
          <div className="report-links">
            <Button as="a" href="/communities/" variant="outline">View Communities</Button>
            <Button as="a" href="/impact/">View Impact Report</Button>
          </div>
        </Card>
      </section>
    </OperationsShell>
  );
}
