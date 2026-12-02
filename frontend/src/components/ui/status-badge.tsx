const statuses = {
  functional: { label: "Functional", tone: "success" },
  broken: { label: "Broken", tone: "critical" },
  "inspection-required": { label: "Inspection required", tone: "warning" },
  "follow-up-proposed": { label: "Follow-up proposed", tone: "info" },
  "pending-approval": { label: "Pending approval", tone: "info" },
  unverified: { label: "Unverified", tone: "neutral" },
} as const;

export type AssetStatus = keyof typeof statuses;

export function StatusBadge({ status }: { status: AssetStatus }) {
  const { label, tone } = statuses[status];
  return (
    <span className={`status-badge status-badge--${tone}`}>
      <span className="badge-dot" aria-hidden="true" />
      {label}
    </span>
  );
}
