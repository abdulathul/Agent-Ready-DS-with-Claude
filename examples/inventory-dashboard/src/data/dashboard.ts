/**
 * Dashboard data shapes and a mock API. Replace `fetchDashboard` with your real endpoint;
 * the UI only depends on the `DashboardData` type.
 */

export type ItemGroup = "Drinks" | "Bakery" | "Grocery" | "Snacks";
export const ITEM_GROUPS: ItemGroup[] = ["Drinks", "Bakery", "Grocery", "Snacks"];

export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";
export const STOCK_STATUS_LABEL: Record<StockStatus, string> = {
  "in-stock": "In stock",
  "low-stock": "Low stock",
  "out-of-stock": "Out of stock",
};

export interface StockItem {
  id: string;
  name: string;
  /** Item code shown under the name, e.g. "BEV-001". */
  sku: string;
  group: ItemGroup;
  qty: number;
  /** At or below this quantity the item counts as low stock. */
  reorderLevel: number;
  /** Unit price in kyat. */
  price: number;
}

export function stockStatus(item: Pick<StockItem, "qty" | "reorderLevel">): StockStatus {
  if (item.qty <= 0) return "out-of-stock";
  if (item.qty <= item.reorderLevel) return "low-stock";
  return "in-stock";
}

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

const items: StockItem[] = [
  { id: "1", name: "Iced Milk Tea", sku: "BEV-001", group: "Drinks", qty: 24, reorderLevel: 10, price: 4000 },
  { id: "2", name: "Lime Soda", sku: "BEV-002", group: "Drinks", qty: 8, reorderLevel: 12, price: 2500 },
  { id: "3", name: "Cold Brew Coffee", sku: "BEV-003", group: "Drinks", qty: 36, reorderLevel: 10, price: 5500 },
  { id: "4", name: "Mango Smoothie", sku: "BEV-004", group: "Drinks", qty: 0, reorderLevel: 6, price: 4500 },
  { id: "5", name: "Bottled Water 1L", sku: "BEV-005", group: "Drinks", qty: 140, reorderLevel: 48, price: 600 },
  { id: "6", name: "Butter Croissant", sku: "BAK-001", group: "Bakery", qty: 18, reorderLevel: 8, price: 2800 },
  { id: "7", name: "Banana Bread", sku: "BAK-002", group: "Bakery", qty: 5, reorderLevel: 6, price: 3200 },
  { id: "8", name: "Chicken Puff", sku: "BAK-003", group: "Bakery", qty: 22, reorderLevel: 10, price: 2200 },
  { id: "9", name: "Custard Bun", sku: "BAK-004", group: "Bakery", qty: 3, reorderLevel: 8, price: 1800 },
  { id: "10", name: "Sourdough Loaf", sku: "BAK-005", group: "Bakery", qty: 9, reorderLevel: 4, price: 7500 },
  { id: "11", name: "Jasmine Rice 5kg", sku: "GRO-001", group: "Grocery", qty: 42, reorderLevel: 15, price: 18500 },
  { id: "12", name: "Peanut Oil 1L", sku: "GRO-002", group: "Grocery", qty: 11, reorderLevel: 12, price: 6800 },
  { id: "13", name: "Fish Sauce", sku: "GRO-003", group: "Grocery", qty: 27, reorderLevel: 10, price: 2400 },
  { id: "14", name: "Instant Noodles (5 pack)", sku: "GRO-004", group: "Grocery", qty: 64, reorderLevel: 20, price: 3500 },
  { id: "15", name: "Palm Sugar", sku: "GRO-005", group: "Grocery", qty: 0, reorderLevel: 6, price: 3000 },
  { id: "16", name: "Green Tea Leaves", sku: "GRO-006", group: "Grocery", qty: 14, reorderLevel: 5, price: 4200 },
  { id: "17", name: "Potato Chips", sku: "SNK-001", group: "Snacks", qty: 33, reorderLevel: 12, price: 1500 },
  { id: "18", name: "Tamarind Flakes", sku: "SNK-002", group: "Snacks", qty: 6, reorderLevel: 10, price: 1200 },
  { id: "19", name: "Roasted Peanuts", sku: "SNK-003", group: "Snacks", qty: 19, reorderLevel: 8, price: 1700 },
  { id: "20", name: "Chocolate Wafer", sku: "SNK-004", group: "Snacks", qty: 4, reorderLevel: 10, price: 1300 },
  { id: "21", name: "Rice Crackers", sku: "SNK-005", group: "Snacks", qty: 28, reorderLevel: 8, price: 2000 },
];

const mockData: DashboardData = {
  lowStockCount: 14,
  kpis: [
    { id: "stock-value", label: "Stock value", value: "48.2M Ks", caption: "42 orders today" },
    { id: "items", label: "Items", value: "312", caption: "42 orders today" },
    { id: "low-stock", label: "Low stock", value: "14", caption: "−4% vs last week", trend: "down" },
    { id: "movements", label: "Movements today", value: "86", caption: "+12% vs last week", trend: "up" },
  ],
  salesByCategory: [
    { label: "Drinks", value: 1_200_000 },
    { label: "Bakery", value: 860_000 },
    { label: "Grocery", value: 640_000 },
    { label: "Snacks", value: 320_000 },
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
