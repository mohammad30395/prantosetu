const assetStatuses = {
  functional: { label: "Functional", tone: "success" },
  broken: { label: "Broken", tone: "critical" },
  "inspection-required": { label: "Inspection required", tone: "warning" },
  "follow-up-proposed": { label: "Follow-up proposed", tone: "info" },
  unverified: { label: "Unverified", tone: "neutral" },
} as const;

const statuses = {
  ...assetStatuses,
  "pending-approval": { label: "Pending approval", tone: "info" },
  "on-track": { label: "On track", tone: "success" },
  overdue: { label: "Overdue", tone: "warning" },
  repaid: { label: "Repaid", tone: "neutral" },
} as const;

export type AssetStatus = keyof typeof assetStatuses | "pending-approval";

export function StatusBadge({ status }: { status: keyof typeof statuses }) {
  const { label, tone } = statuses[status];
  return (
    <span className={`status-badge status-badge--${tone}`}>
      <span className="badge-dot" aria-hidden="true" />
      {label}
    </span>
  );
}
