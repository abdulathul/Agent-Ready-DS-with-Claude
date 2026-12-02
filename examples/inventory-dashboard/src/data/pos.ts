/**
 * Register (POS) data and rules. Products, prices and stock come from the shared catalogue;
 * a completed sale lowers stock on hand. Replace `completeSale` in PosPage with your sales API.
 */
import type { StockItem } from "./dashboard";

/** Myanmar commercial tax on retail sales. */
export const TAX_RATE = 0.05;

export type PaymentMethod = "cash" | "kbzpay" | "wave" | "loyalty";
export const PAYMENT_LABEL: Record<PaymentMethod, string> = { cash: "Cash", kbzpay: "KBZPay", wave: "Wave", loyalty: "Loyalty" };

/** One part of a (possibly split) payment. */
export interface Payment {
  method: PaymentMethod;
  amount: number;
}

export interface Customer {
  id: string;
  name: string;
  phone?: string;
  /** Loyalty balance the customer can spend, in kyat. */
  loyalty?: number;
}

export const WALK_IN: Customer = { id: "walk-in", name: "Walk-in customer" };

export const CUSTOMERS: Customer[] = [
  WALK_IN,
  { id: "c1", name: "Daw Khin Myo", phone: "09 795 112 334", loyalty: 5000 },
  { id: "c2", name: "U Aung Ko", phone: "09 450 778 120", loyalty: 1200 },
  { id: "c3", name: "Ma Thida", phone: "09 263 900 541" },
];

export interface OrderLine {
  sku: string;
  qty: number;
}

/** The order shown on first open (the Figma example). */
export const DEMO_ORDER: OrderLine[] = [
  { sku: "BEV-001", qty: 2 },
  { sku: "BAK-001", qty: 3 },
  { sku: "GRO-001", qty: 1 },
];

export interface Sale {
  number: string;
  at: Date;
  customer: Customer;
  lines: { sku: string; name: string; qty: number; price: number }[];
  net: number;
  tax: number;
  total: number;
  payments: Payment[];
  /** Cash given back when cash paid more than the remaining amount. */
  change: number;
}

export function orderTotals(lines: OrderLine[], items: StockItem[]) {
  const net = lines.reduce((sum, l) => sum + (items.find((i) => i.sku === l.sku)?.price ?? 0) * l.qty, 0);
  const tax = Math.round(net * TAX_RATE);
  return { net, tax, total: net + tax };
}
