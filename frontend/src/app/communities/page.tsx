import type { Metadata } from "next";
import { LandingIcon, type LandingIconName } from "@/components/landing/landing-icon";
import { CommunityMap } from "@/components/operations/community-map";
import { OperationsShell } from "@/components/operations/operations-shell";
import { Card } from "@/components/ui/card";
import { MetricCard } from "@/components/ui/metric-card";
import { demoInventory, demoVillages } from "@/data/demo-scenario";
import "@/components/operations/community-assets.css";

export const metadata: Metadata = {
  title: "Community Coverage | PrantoSetu",
  description: "A fictional village inventory and schematic for the PrantoSetu Round 1 prototype.",
};

const metrics = [
  { label: "Villages", value: demoInventory.villages, icon: "target" },
  { label: "Households", value: demoInventory.households, icon: "people" },
  { label: "Water points", value: demoInventory.total, icon: "water" },
  { label: "Functional", value: demoInventory.functional, icon: "chart" },
  { label: "Broken", value: demoInventory.broken, icon: "wrench" },
] satisfies { label: string; value: number; icon: LandingIconName }[];

export default function Communities() {
  return (
    <OperationsShell
      current="/communities"
      title="Community Coverage"
      description="Explore the fictional village inventory and the locations marked for follow-up in the Round 1 water programme."
    >
      <div className="operations-metrics community-metrics" role="group" aria-label="Fictional community totals">
        {metrics.map(({ label, value, icon }) => (
          <MetricCard key={label} label={label} value={String(value)} icon={<LandingIcon name={icon} />} />
        ))}
      </div>

      <section className="operations-section" aria-labelledby="map-title">
        <h2 id="map-title" className="type-h2">Village assessment map</h2>
        <Card className="operations-card">
          <p className="type-body-sm text-tone-secondary">Select a village to see its preset inventory and assessment focus.</p>
          <CommunityMap />
          <p className="type-body-sm text-tone-secondary">
            Verified coverage requires field data on water quality, capacity, and accessibility.
          </p>
        </Card>
      </section>

      <section className="operations-section" aria-labelledby="village-table-title">
        <h2 id="village-table-title" className="type-h2">Village inventory</h2>
        <Card>
          <table className="operations-table community-table">
            <caption className="sr-only">Fictional water-point counts and households by village</caption>
            <thead>
              <tr>
                <th scope="col">Village</th>
                <th scope="col">Households</th>
                <th scope="col">Total points</th>
                <th scope="col">Functional</th>
                <th scope="col">Broken</th>
              </tr>
            </thead>
            <tbody>
              {demoVillages.map(({ name, households, total, functional, broken }) => (
                <tr key={name}>
                  <th scope="row">Village {name}</th>
                  <td>{households}</td><td>{total}</td><td>{functional}</td><td>{broken}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>
    </OperationsShell>
  );
}
