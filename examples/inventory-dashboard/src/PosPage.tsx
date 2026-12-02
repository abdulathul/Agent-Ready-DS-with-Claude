import { useEffect, useState } from "react";
import { Skeleton, toast } from "@betterone/ui";
import type { StockItem } from "./data/dashboard";
import { CUSTOMERS, DEMO_ORDER, WALK_IN, orderTotals, type Customer, type OrderLine, type Payment, type Sale } from "./data/pos";
import { formatKs } from "./lib/format";
import { PosTopbar, type Language } from "./components/pos/PosTopbar";
import { ItemPane } from "./components/pos/ItemPane";
import { CartPanel } from "./components/pos/CartPanel";
import { PaymentPanel } from "./components/pos/PaymentPanel";
import { RecentOrdersSheet } from "./components/pos/RecentOrdersSheet";

export const POS_PATH = "/orders";
export const POS_CHECKOUT_PATH = "/orders/checkout";

type Step = "sell" | "payment";
const stepFromPath = (): Step => (window.location.pathname.replace(/\/+$/, "") === POS_CHECKOUT_PATH ? "payment" : "sell");

export interface PosPageProps {
  /** Catalogue items with live stock; `null` while loading. */
  items: StockItem[] | null;
  /** Lowers stock after a sale (the parent owns stock). */
  onStockSold: (sold: { sku: string; qty: number }[]) => void;
  /** Records the sale. Defaults to a mock; replace with your sales API. */
  completeSale?: (sale: Omit<Sale, "number" | "at">) => Promise<Pick<Sale, "number" | "at">>;
  /** Starting order. @default DEMO_ORDER */
  initialOrder?: OrderLine[];
}

let saleSeq = 1000;
const mockCompleteSale: NonNullable<PosPageProps["completeSale"]> = () =>
  new Promise((resolve) => setTimeout(() => resolve({ number: `S-${++saleSeq}`, at: new Date() }), 500));

/**
 * Orders → the register. Two steps, each with its own URL:
 * - `/orders` (Figma: POS / Sell, 29:3340): tap items to build the order, adjust quantities, pick a customer.
 * - `/orders/checkout` (Figma: POS / Payment, 29:3334): take one or more payments, then Complete order.
 * Quantities can't exceed stock on hand; a completed sale lowers stock.
 */
export function PosPage({ items, onStockSold, completeSale = mockCompleteSale, initialOrder = DEMO_ORDER }: PosPageProps) {
  const [step, setStep] = useState<Step>(stepFromPath);
  const [language, setLanguage] = useState<Language>("en");
  const [lines, setLines] = useState<OrderLine[]>(initialOrder);
  const [activeSku, setActiveSku] = useState<string | null>(initialOrder[0]?.sku ?? null);
  const [customers, setCustomers] = useState<Customer[]>(CUSTOMERS);
  const [customerId, setCustomerId] = useState(WALK_IN.id);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [showRecent, setShowRecent] = useState(false);
  const [sales, setSales] = useState<Sale[]>([]);

  // Browser back/forward moves between the two steps.
  useEffect(() => {
    const onPop = () => setStep(stepFromPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    document.title = step === "payment" ? "Payment · Shwe Retail Counter 1" : "Orders · Shwe Retail Counter 1";
  }, [step]);

  const goTo = (next: Step) => {
    const path = next === "payment" ? POS_CHECKOUT_PATH : POS_PATH;
    if (window.location.pathname !== path) window.history.pushState(null, "", path);
    setStep(next);
  };

  // An empty order can't be paid for.
  const effectiveStep: Step = step === "payment" && lines.length === 0 ? "sell" : step;

  const quantities = Object.fromEntries(lines.map((l) => [l.sku, l.qty]));
  const customer = customers.find((c) => c.id === customerId) ?? WALK_IN;

  const setQty = (sku: string, qty: number) => {
    setActiveSku(sku);
    setLines((prev) => {
      const max = items?.find((i) => i.sku === sku)?.qty ?? 0;
      const clamped = Math.min(qty, max);
      if (clamped <= 0) return prev.filter((l) => l.sku !== sku);
      return prev.some((l) => l.sku === sku) ? prev.map((l) => (l.sku === sku ? { ...l, qty: clamped } : l)) : [...prev, { sku, qty: clamped }];
    });
  };

  const changeCustomer = (id: string) => {
    setCustomerId(id);
    // Loyalty belongs to the customer; drop it if they change.
    setPayments((ps) => ps.filter((p) => p.method !== "loyalty"));
  };

  const total = items ? orderTotals(lines, items).total : 0;

  const complete = async () => {
    if (!items) return;
    const { net, tax } = orderTotals(lines, items);
    const paid = payments.reduce((s, p) => s + p.amount, 0);
    const change = Math.max(0, paid - total);
    const saleLines = lines.map((l) => {
      const item = items.find((i) => i.sku === l.sku)!;
      return { sku: l.sku, name: item.name, qty: l.qty, price: item.price };
    });
    try {
      const done = await completeSale({ customer, lines: saleLines, net, tax, total, payments, change });
      setSales((s) => [{ ...done, customer, lines: saleLines, net, tax, total, payments, change }, ...s]);
      onStockSold(lines);
      setLines([]);
      setActiveSku(null);
      setPayments([]);
      setCustomerId(WALK_IN.id);
      goTo("sell");
      toast.success(`Sale ${done.number} completed · ${formatKs(total)}` + (change > 0 ? ` · give ${formatKs(change)} change` : ""));
    } catch (err) {
      toast.error("The sale wasn't recorded. Check the connection and try again.");
      throw err;
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-muted text-foreground lg:h-dvh">
      <PosTopbar
        counter="Counter 1"
        shiftSince="08:30"
        language={language}
        onLanguageChange={setLanguage}
        onRecentOrders={() => setShowRecent(true)}
        recentCount={sales.length}
      />
      <main className="flex min-h-0 flex-1 flex-col gap-3 p-3 lg:flex-row" aria-busy={items === null}>
        {items ? (
          <>
            {effectiveStep === "payment" ? (
              <PaymentPanel
                total={total}
                payments={payments}
                onPaymentsChange={setPayments}
                customer={customer}
                onBack={() => goTo("sell")}
                onComplete={complete}
              />
            ) : (
              <ItemPane items={items} quantities={quantities} language={language} onAdd={(item) => setQty(item.sku, (quantities[item.sku] ?? 0) + 1)} />
            )}
            <CartPanel
              lines={lines}
              items={items}
              language={language}
              activeSku={activeSku}
              onQtyChange={setQty}
              customers={customers}
              customerId={customerId}
              onCustomerChange={changeCustomer}
              onAddCustomer={(c) => setCustomers((cs) => [...cs, c])}
              onCheckout={() => goTo("payment")}
              hideCheckout={effectiveStep === "payment"}
            />
          </>
        ) : (
          <>
            <Skeleton shape="rectangle" className="h-96 flex-1 rounded-xl" />
            <Skeleton shape="rectangle" className="h-96 rounded-xl lg:w-100" />
          </>
        )}
      </main>
      <RecentOrdersSheet open={showRecent} onOpenChange={setShowRecent} sales={sales} />
    </div>
  );
}
