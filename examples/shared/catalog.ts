/**
 * The one product catalogue both example apps read: the Inventory dashboard (back office) and the
 * Store home (storefront). In production this is your products/stock API; both apps call it, so a
 * stock change made in Inventory is what shoppers see in the Store.
 */

export type ItemGroup = "Drinks" | "Bakery" | "Grocery" | "Snacks" | "Household";
export const ITEM_GROUPS: ItemGroup[] = ["Drinks", "Bakery", "Grocery", "Snacks", "Household"];

export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";
export const STOCK_STATUS_LABEL: Record<StockStatus, string> = {
  "in-stock": "In stock",
  "low-stock": "Low stock",
  "out-of-stock": "Out of stock",
};

export interface CatalogItem {
  id: string;
  /** URL name of the product page in the Store, e.g. "iced-milk-tea". */
  slug: string;
  /** Item code, e.g. "BEV-001". */
  sku: string;
  name: string;
  /** Burmese name, shown in the Store under the English one. */
  nameMy?: string;
  group: ItemGroup;
  qty: number;
  /** At or below this quantity the item is low stock (Inventory alert, Store "Only N left"). */
  reorderLevel: number;
  /** Selling price per unit, in kyat. */
  price: number;
  /** Valuation rate (cost per unit), in kyat. Defaults to 60% of price. */
  cost?: number;
  /** Sales unit, e.g. "Cup", "Bag". @default "Piece" */
  unit?: string;
  /** Units held for open orders. @default 0 */
  reserved?: number;
  /** @default "Main store" */
  warehouse?: string;
  image?: string;
}

/** An item with every optional detail filled in (for detail views). */
export function itemDetails(item: CatalogItem): Required<Omit<CatalogItem, "nameMy" | "image">> & Pick<CatalogItem, "nameMy" | "image"> {
  return {
    ...item,
    cost: item.cost ?? Math.round((item.price * 0.6) / 100) * 100,
    unit: item.unit ?? "Piece",
    reserved: item.reserved ?? 0,
    warehouse: item.warehouse ?? "Main store",
  };
}

/** The single stock rule both apps use. */
export function stockStatus(item: Pick<CatalogItem, "qty" | "reorderLevel">): StockStatus {
  if (item.qty <= 0) return "out-of-stock";
  if (item.qty <= item.reorderLevel) return "low-stock";
  return "in-stock";
}

export const catalog: CatalogItem[] = [
  { id: "1", slug: "iced-milk-tea", sku: "BEV-001", name: "Iced Milk Tea", nameMy: "လက်ဖက်ရည်အေး", group: "Drinks", qty: 24, reorderLevel: 10, price: 4000, cost: 2500, unit: "Cup", reserved: 3 },
  { id: "2", slug: "lime-soda", sku: "BEV-002", name: "Lime Soda", group: "Drinks", qty: 8, reorderLevel: 12, price: 2500 },
  { id: "3", slug: "cold-brew-coffee", sku: "BEV-003", name: "Cold Brew Coffee", group: "Drinks", qty: 36, reorderLevel: 10, price: 5500 },
  { id: "4", slug: "mango-smoothie", sku: "BEV-004", name: "Mango Smoothie", group: "Drinks", qty: 0, reorderLevel: 6, price: 4500 },
  { id: "5", slug: "bottled-water-1l", sku: "BEV-005", name: "Bottled Water 1L", group: "Drinks", qty: 140, reorderLevel: 48, price: 600 },
  { id: "6", slug: "butter-bun", sku: "BAK-001", name: "Butter Bun", nameMy: "ထောပတ်ပေါင်မုန့်", group: "Bakery", qty: 24, reorderLevel: 10, price: 1500 },
  { id: "7", slug: "butter-croissant", sku: "BAK-002", name: "Butter Croissant", group: "Bakery", qty: 18, reorderLevel: 8, price: 2800 },
  { id: "8", slug: "banana-bread", sku: "BAK-003", name: "Banana Bread", group: "Bakery", qty: 5, reorderLevel: 6, price: 3200 },
  { id: "9", slug: "custard-bun", sku: "BAK-004", name: "Custard Bun", group: "Bakery", qty: 3, reorderLevel: 8, price: 1800 },
  { id: "10", slug: "sourdough-loaf", sku: "BAK-005", name: "Sourdough Loaf", group: "Bakery", qty: 9, reorderLevel: 4, price: 7500 },
  { id: "11", slug: "paw-san-rice-5kg", sku: "GRO-001", name: "Paw San Rice 5kg", nameMy: "ပေါ်ဆန်းမွှေး ၅ ကီလို", group: "Grocery", qty: 3, reorderLevel: 10, price: 18500 },
  { id: "12", slug: "eggs-10", sku: "GRO-002", name: "Eggs (10)", nameMy: "ကြက်ဥ ၁၀ လုံး", group: "Grocery", qty: 0, reorderLevel: 12, price: 3000 },
  { id: "13", slug: "peanut-oil-1l", sku: "GRO-003", name: "Peanut Oil 1L", group: "Grocery", qty: 11, reorderLevel: 12, price: 6800 },
  { id: "14", slug: "fish-sauce", sku: "GRO-004", name: "Fish Sauce", group: "Grocery", qty: 27, reorderLevel: 10, price: 2400 },
  { id: "15", slug: "instant-noodles-5", sku: "GRO-005", name: "Instant Noodles (5 pack)", group: "Grocery", qty: 64, reorderLevel: 20, price: 3500 },
  { id: "16", slug: "potato-chips", sku: "SNK-001", name: "Potato Chips", group: "Snacks", qty: 33, reorderLevel: 12, price: 1500 },
  { id: "17", slug: "tamarind-flakes", sku: "SNK-002", name: "Tamarind Flakes", group: "Snacks", qty: 6, reorderLevel: 10, price: 1200 },
  { id: "18", slug: "roasted-peanuts", sku: "SNK-003", name: "Roasted Peanuts", group: "Snacks", qty: 19, reorderLevel: 8, price: 1700 },
  { id: "19", slug: "chocolate-wafer", sku: "SNK-004", name: "Chocolate Wafer", group: "Snacks", qty: 4, reorderLevel: 10, price: 1300 },
  { id: "20", slug: "dish-soap", sku: "HH-001", name: "Dish Soap", group: "Household", qty: 22, reorderLevel: 8, price: 2200 },
  { id: "21", slug: "laundry-powder-1kg", sku: "HH-002", name: "Laundry Powder 1kg", group: "Household", qty: 15, reorderLevel: 6, price: 4800 },
  { id: "22", slug: "toilet-paper-10", sku: "HH-003", name: "Toilet Paper (10 rolls)", group: "Household", qty: 7, reorderLevel: 10, price: 6500 },
];

/** Items at or below their reorder level (including out of stock). */
export const lowStockItems = (items: CatalogItem[]) => items.filter((i) => stockStatus(i) !== "in-stock");

/** Total value of stock on hand, in kyat. */
export const stockValue = (items: CatalogItem[]) => items.reduce((sum, i) => sum + i.qty * i.price, 0);

/** Number of products per group, in ITEM_GROUPS order. */
export const groupCounts = (items: CatalogItem[]) =>
  ITEM_GROUPS.map((group) => ({ group, count: items.filter((i) => i.group === group).length }));
