/**
 * Dashboard data shapes and a mock API. Replace `fetchDashboard` with your real endpoint;
 * the UI only depends on the `DashboardData` type.
 */

import { catalog, lowStockItems, stockValue, type CatalogItem } from "../../../shared/catalog";
import { formatKsCompact } from "../lib/format";

export { ITEM_GROUPS, STOCK_STATUS_LABEL, stockStatus, type ItemGroup, type StockStatus } from "../../../shared/catalog";

/** A row in the items table: a product from the shared catalogue (also sold in the Store). */
export type StockItem = CatalogItem;

export interface Kpi {
  id: string;
  label: string;
  /** Already formatted for display, e.g. "48.2M Ks". */
  value: string;
  /** Small line under the value. */
  caption: string;
  /** Colours the caption: `up` = success, `down` = destructive. */
  trend?: "up" | "down";
}

export interface DashboardData {
  /** Items at or below their reorder level, across all warehouses. */
  lowStockCount: number;
  kpis: Kpi[];
  salesByCategory: { label: string; value: number }[];
  ordersThisWeek: { day: string; value: number }[];
  items: StockItem[];
}

const items: StockItem[] = catalog;
const lowStockCount = lowStockItems(items).length;

const mockData: DashboardData = {
  lowStockCount,
  kpis: [
    { id: "stock-value", label: "Stock value", value: formatKsCompact(stockValue(items)), caption: "42 orders today" },
    { id: "items", label: "Items", value: String(items.length), caption: "42 orders today" },
    { id: "low-stock", label: "Low stock", value: String(lowStockCount), caption: "\u22124% vs last week", trend: "down" },
    { id: "movements", label: "Movements today", value: "86", caption: "+12% vs last week", trend: "up" },
  ],
  salesByCategory: [
    { label: "Drinks", value: 1_200_000 },
    { label: "Bakery", value: 860_000 },
    { label: "Grocery", value: 640_000 },
    { label: "Snacks", value: 320_000 },
    { label: "Household", value: 210_000 },
  ],
  ordersThisWeek: [
    { day: "Mon", value: 20 },
    { day: "Tue", value: 32 },
    { day: "Wed", value: 26 },
    { day: "Thu", value: 45 },
    { day: "Fri", value: 55 },
    { day: "Sat", value: 70 },
    { day: "Sun", value: 38 },
  ],
  items,
};

/** Mock request. Swap for `fetch("/api/inventory/dashboard")` in a real app. */
export function fetchDashboard({ delayMs = 600, signal }: { delayMs?: number; signal?: AbortSignal } = {}) {
  return new Promise<DashboardData>((resolve, reject) => {
    const timer = setTimeout(() => resolve(structuredClone(mockData)), delayMs);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
}

export { mockData as dashboardFixture };
