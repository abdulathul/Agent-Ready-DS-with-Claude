import { Card, CardDescription, CardHeader, CardTitle } from "@betterone/ui";
import { formatKsCompact } from "../lib/format";

/** Tallest bar in the vertical chart, in rem (Figma: 140px for the week's highest day). */
const MAX_BAR_REM = 8.75;

const DAY_NAMES: Record<string, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

interface ChartCardProps {
  title: string;
  description: string;
}

/**
 * Horizontal bars, one per category (Figma: Organisms/Bar Chart Card + Molecules/Bar Row).
 * Bar length is relative to the largest value.
 */
export function SalesByCategoryCard({ title, description, data }: ChartCardProps & { data: { label: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <Card className="gap-3 p-5 shadow-none">
      <CardHeader className="gap-1">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <ul className="flex flex-col gap-3">
        {data.map((row) => (
          <li key={row.label} className="flex h-7 items-center gap-3">
            <span className="w-28 shrink-0 truncate type-body-small text-foreground">{row.label}</span>
            <span aria-hidden="true" className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
              <span className="block h-full bg-primary" style={{ width: `${(row.value / max) * 100}%` }} />
            </span>
            <span className="w-18 shrink-0 text-right type-label-semibold text-foreground tabular-nums">{formatKsCompact(row.value)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/**
 * Vertical bars, one per day (Figma: Organisms/Vertical Bar Chart).
 * Each day is read to screen readers as "Monday: 20 orders".
 */
export function OrdersThisWeekCard({ title, description, data }: ChartCardProps & { data: { day: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <Card className="gap-3 p-5 shadow-none">
      <CardHeader className="gap-1">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <ul className="flex items-end gap-3">
        {data.map((d) => (
          <li key={d.day} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
            <span aria-hidden="true" className="type-caption-default text-foreground tabular-nums">
              {d.value}
            </span>
            <span
              aria-hidden="true"
              className="block w-full max-w-8 rounded-t-sm bg-primary"
              style={{ height: `${(d.value / max) * MAX_BAR_REM}rem` }}
            />
            <span aria-hidden="true" className="type-caption-regular text-muted-foreground">
              {d.day}
            </span>
            <span className="sr-only">
              {DAY_NAMES[d.day] ?? d.day}: {d.value} orders
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
