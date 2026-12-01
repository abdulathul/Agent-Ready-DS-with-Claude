import { Card, Skeleton, cn } from "@betterone/ui";
import { Icon } from "@betterone/ui/icons";
import type { Kpi } from "../data/dashboard";

const captionTone = {
  up: "text-success",
  down: "text-destructive",
  none: "text-muted-foreground",
} as const;

/**
 * Single metric with label and trend (Figma: Molecules/KPI Card, 9:197).
 * Built from the library's Card; moves to `@betterone/product` once that package exists.
 */
export function KpiCard({ kpi }: { kpi: Kpi }) {
  return (
    <Card className="gap-1 p-5 shadow-none">
      <div className="flex items-center justify-between gap-2">
        <h3 className="type-label-medium text-card-foreground">{kpi.label}</h3>
        <Icon name="trend-up" className="text-muted-foreground" />
      </div>
      <p className="type-brand-default text-card-foreground tabular-nums">{kpi.value}</p>
      <p className={cn("type-caption-regular", captionTone[kpi.trend ?? "none"])}>{kpi.caption}</p>
    </Card>
  );
}

export function KpiCardSkeleton() {
  return (
    <Card className="gap-2 p-5 shadow-none" aria-hidden="true">
      <Skeleton shape="line-short" />
      <Skeleton shape="line" className="h-8 w-28" />
      <Skeleton shape="line-short" className="w-24" />
    </Card>
  );
}
