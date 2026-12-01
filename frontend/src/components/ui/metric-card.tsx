import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { IconContainer } from "@/components/ui/icon-container";
import { StatusBadge, type AssetStatus } from "@/components/ui/status-badge";

type MetricCardProps = {
  label: string;
  value: string;
  icon?: ReactNode;
  supportingText?: string;
  status?: AssetStatus;
  illustrative?: boolean;
};

export function MetricCard({
  label,
  value,
  icon,
  supportingText,
  status,
  illustrative = false,
}: MetricCardProps) {
  return (
    <Card as="article" className="metric-card">
      {(icon || illustrative) && (
        <div className="metric-card-top">
          {icon && <IconContainer>{icon}</IconContainer>}
          {illustrative && <p className="data-label type-caption">Fictional data</p>}
        </div>
      )}
      <dl>
        <dt className="type-body-sm font-semibold text-tone-secondary">{label}</dt>
        <dd className="type-metric">{value}</dd>
      </dl>
      {(supportingText || status) && (
        <div className="metric-card-meta">
          {supportingText && <p className="type-body-sm text-tone-secondary">{supportingText}</p>}
          {status && <StatusBadge status={status} />}
        </div>
      )}
    </Card>
  );
}
