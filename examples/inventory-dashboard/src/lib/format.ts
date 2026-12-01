const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const whole = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });

/** Myanmar kyat, short: 48200000 → "48.2M Ks". */
export const formatKsCompact = (value: number) => `${compact.format(value)} Ks`;

/** Myanmar kyat, full: 4000 → "4,000 Ks". */
export const formatKs = (value: number) => `${whole.format(value)} Ks`;

/** Week-over-week change: 0.12 → "+12% vs last week", -0.04 → "−4% vs last week". */
export function formatChange(ratio: number) {
  const pct = Math.round(Math.abs(ratio) * 100);
  const sign = ratio > 0 ? "+" : ratio < 0 ? "−" : "";
  return `${sign}${pct}% vs last week`;
}

/**
 * Page numbers to show in pagination: first, last, and the current page with one neighbour,
 * with `"ellipsis"` for gaps. 10 pages, page 2 → [1, 2, 3, "ellipsis", 10].
 */
export function pageRange(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | "ellipsis")[] = [];
  sorted.forEach((p, i) => {
    const prev = sorted[i - 1];
    if (prev !== undefined && p - prev > 1) out.push("ellipsis");
    out.push(p);
  });
  return out;
}
