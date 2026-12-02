/**
 * Where each app lives, so they can link to each other. Set `VITE_STORE_URL` and
 * `VITE_INVENTORY_URL` per deployment (e.g. https://shop.example.com, https://admin.example.com);
 * the defaults are the local dev servers (`pnpm example:store`, `pnpm example:dashboard`).
 */
const env = import.meta.env as Record<string, string | undefined>;

export const STORE_URL = (env.VITE_STORE_URL ?? "http://localhost:5181").replace(/\/$/, "");
export const INVENTORY_URL = (env.VITE_INVENTORY_URL ?? "http://localhost:5180").replace(/\/$/, "");

/** A product's page in the Store. */
export const storeProductUrl = (slug: string) => `${STORE_URL}/product/${slug}`;

/** The Inventory items list, filtered to one product code. */
export const inventoryItemUrl = (sku: string) => `${INVENTORY_URL}/items?q=${encodeURIComponent(sku)}`;
