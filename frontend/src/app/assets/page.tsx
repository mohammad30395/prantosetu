import type { Metadata } from "next";
import { InventoryBreakdown } from "@/components/operations/inventory-breakdown";
import { OperationsShell } from "@/components/operations/operations-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { demoAssets } from "@/data/demo-assets";
import { demoInventory } from "@/data/demo-scenario";
import "@/components/operations/community-assets.css";

export const metadata: Metadata = {
  title: "Asset Registry | PrantoSetu",
  description: "Fictional water-point totals and sample records for the PrantoSetu Round 1 prototype.",
};

export default function Assets() {
  return (
    <OperationsShell
      current="/assets"
      title="Asset Registry"
      description="Review the fictional water-point inventory and open the available sample asset passport."
    >
      <section className="operations-section" aria-labelledby="registry-inventory-title">
        <h2 id="registry-inventory-title" className="type-h2">Full fictional inventory</h2>
        <Card className="operations-card registry-overview">
          <div>
            <p className="type-metric">{demoInventory.total}</p>
            <p className="type-body-sm text-tone-secondary">Water points across {demoInventory.villages} villages</p>
          </div>
          <div className="registry-breakdown">
            <h3 className="type-h3">Condition breakdown</h3>
            <InventoryBreakdown />
          </div>
        </Card>
      </section>

      <section className="operations-section" aria-labelledby="registry-records-title">
        <h2 id="registry-records-title" className="type-h2">Illustrative asset records</h2>
        <Card className="operations-card registry-records">
          <p className="type-body-sm text-tone-secondary">Showing {demoAssets.length} sample records from the {demoInventory.total}-point fictional inventory.</p>
          <table className="operations-table registry-table" role="table">
            <caption className="sr-only">Example water-point asset records</caption>
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">Asset ID</th>
                <th scope="col" role="columnheader">Asset type</th>
                <th scope="col" role="columnheader">Village</th>
                <th scope="col" role="columnheader">Condition</th>
                <th scope="col" role="columnheader">Inspection</th>
                <th scope="col" role="columnheader">Passport</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {demoAssets.map(({ id, type, village, condition, inspection, passportPath }) => (
                <tr key={id} role="row">
                  <th scope="row" role="rowheader">{id}</th>
                  <td role="cell"><span className="registry-mobile-label" aria-hidden="true">Asset type</span>{type}</td>
                  <td role="cell"><span className="registry-mobile-label" aria-hidden="true">Village</span>Village {village}</td>
                  <td role="cell"><span className="registry-mobile-label" aria-hidden="true">Condition</span><StatusBadge status={condition} /></td>
                  <td role="cell"><span className="registry-mobile-label" aria-hidden="true">Inspection</span><StatusBadge status={inspection} /></td>
                  <td role="cell" className="registry-action">
                    {passportPath ? (
                      <Button as="a" href={passportPath} variant="outline" size="sm" aria-label={`View passport for ${id}`}>View Passport</Button>
                    ) : <span className="type-body-sm text-tone-secondary">Passport unavailable</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>
    </OperationsShell>
  );
}
