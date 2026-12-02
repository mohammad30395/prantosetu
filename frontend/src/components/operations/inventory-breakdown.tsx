import { StatusBadge } from "@/components/ui/status-badge";
import { demoInventory } from "@/data/demo-scenario";

export function InventoryBreakdown() {
  return (
    <>
      <dl className="operations-breakdown">
        <div><dt><StatusBadge status="functional" /></dt><dd>{demoInventory.functional} <span>({demoInventory.functionalShare})</span></dd></div>
        <div><dt><StatusBadge status="broken" /></dt><dd>{demoInventory.broken} <span>({demoInventory.brokenShare})</span></dd></div>
      </dl>
      <div className="operations-bar" aria-hidden="true">
        <span className="operations-bar-functional" style={{ width: demoInventory.functionalShare }} />
        <span className="operations-bar-broken" style={{ width: demoInventory.brokenShare }} />
      </div>
    </>
  );
}
