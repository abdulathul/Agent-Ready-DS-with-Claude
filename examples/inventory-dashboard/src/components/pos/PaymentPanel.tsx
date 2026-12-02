import { useId, useState, type FormEvent } from "react";
import { Button, Input, Label, RadioGroup, RadioGroupItem, Spinner, cn, toast } from "@betterone/ui";
import { Icon, type IconName } from "@betterone/ui/icons";
import { PAYMENT_LABEL, type Customer, type Payment, type PaymentMethod } from "../../data/pos";
import { formatKs } from "../../lib/format";

const METHODS: { value: PaymentMethod; icon: IconName }[] = [
  { value: "cash", icon: "money" },
  { value: "kbzpay", icon: "credit-card" },
  { value: "wave", icon: "credit-card" },
  { value: "loyalty", icon: "money" },
];

const QUICK = [5000, 10000, 20000];
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "000", "0", "back"] as const;

/** Sum paid by each method. */
export const paidBy = (payments: Payment[], method: PaymentMethod) => payments.filter((p) => p.method === method).reduce((s, p) => s + p.amount, 0);

/** Single metric (Figma: Molecules/Stat Tile). */
function StatTile({ label, value, tone }: { label: string; value: string; tone?: "success" | "destructive" }) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5 rounded-md border border-border p-3">
      <dt className="type-caption-regular text-muted-foreground">{label}</dt>
      <dd className={cn("truncate type-label-semibold tabular-nums sm:type-heading-h4", tone === "success" ? "text-success" : tone === "destructive" ? "text-destructive" : "text-foreground")}>
        {value}
      </dd>
    </div>
  );
}

export interface PaymentPanelProps {
  total: number;
  payments: Payment[];
  onPaymentsChange: (payments: Payment[]) => void;
  customer: Customer;
  onBack: () => void;
  onComplete: () => Promise<void>;
}

/**
 * Payment step (Figma: POS / Payment, Organisms/Payment Panel). Take one or more payments —
 * cash, KBZPay, Wave or the customer's loyalty balance — until nothing remains. Cash may exceed the
 * remaining amount (change is given); other methods are capped at what's left.
 */
export function PaymentPanel({ total, payments, onPaymentsChange, customer, onBack, onComplete }: PaymentPanelProps) {
  const id = useId();
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [entry, setEntry] = useState("");
  const [busy, setBusy] = useState(false);

  const paid = payments.reduce((s, p) => s + p.amount, 0);
  const remaining = Math.max(0, total - paid);
  const change = Math.max(0, paid - total);
  const loyaltyLeft = (customer.loyalty ?? 0) - paidBy(payments, "loyalty");

  /** Most this method may take now. */
  const maxFor = (m: PaymentMethod) => (m === "cash" ? Infinity : m === "loyalty" ? Math.min(remaining, loyaltyLeft) : remaining);

  const add = (amount: number) => {
    if (!amount || amount <= 0) return;
    if (remaining <= 0) {
      toast.info("Nothing left to pay. Complete the order.");
      return;
    }
    const capped = Math.min(amount, maxFor(method));
    if (capped <= 0) {
      toast.error(method === "loyalty" ? "No loyalty balance left for this customer." : "Nothing left to pay.");
      return;
    }
    onPaymentsChange([...payments, { method, amount: capped }]);
    setEntry("");
    toast.success(`Payment of ${formatKs(capped)} added`);
  };

  const press = (key: (typeof KEYS)[number]) =>
    setEntry((v) => (key === "back" ? v.slice(0, -1) : (v + key).replace(/^0+(?=\d)/, "").slice(0, 9)));

  const submitEntry = (e: FormEvent) => {
    e.preventDefault();
    add(Number(entry));
  };

  const complete = async () => {
    setBusy(true);
    try {
      await onComplete();
    } catch {
      /* the page reported it; stay here so the cashier can retry */
    } finally {
      setBusy(false);
    }
  };

  const loyaltyDisabled = (customer.loyalty ?? 0) <= 0;

  return (
    <section aria-labelledby={`${id}-title`} className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto rounded-xl border border-border bg-card p-5">
      <h2 id={`${id}-title`} className="type-heading-h4 text-foreground">
        Payment
      </h2>

      <dl className="grid grid-cols-3 gap-2" aria-live="polite">
        <StatTile label="Grand total" value={formatKs(total)} />
        <StatTile label="Paid" value={formatKs(paid)} tone="success" />
        {change > 0 ? (
          <StatTile label="Change" value={formatKs(change)} tone="success" />
        ) : (
          <StatTile label="Remaining" value={formatKs(remaining)} tone={remaining > 0 ? "destructive" : "success"} />
        )}
      </dl>

      <div className="flex flex-col gap-5 xl:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <h3 id={`${id}-method`} className="type-label-semibold text-foreground">
            Payment method
          </h3>
          <RadioGroup value={method} onValueChange={(v) => setMethod(v as PaymentMethod)} aria-labelledby={`${id}-method`} className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:max-w-104">
            {METHODS.map((m) => {
              const disabled = m.value === "loyalty" && loyaltyDisabled;
              return (
                <label
                  key={m.value}
                  htmlFor={`${id}-${m.value}`}
                  className={cn(
                    "group flex min-h-14 items-center gap-3 rounded-lg border border-border p-3 transition-colors",
                    disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:border-input",
                    "has-[[data-state=checked]]:border-2 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:p-2.5",
                    "has-focus-visible:outline-2 has-focus-visible:outline-ring",
                  )}
                >
                  <RadioGroupItem id={`${id}-${m.value}`} value={m.value} disabled={disabled} className="sr-only" />
                  <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-foreground group-has-[[data-state=checked]]:bg-primary group-has-[[data-state=checked]]:text-primary-foreground">
                    <Icon name={m.icon} />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="type-label-medium text-foreground">{PAYMENT_LABEL[m.value]}</span>
                    <span className="truncate type-caption-regular text-muted-foreground tabular-nums">
                      {m.value === "loyalty" && loyaltyDisabled ? "No balance" : formatKs(paidBy(payments, m.value))}
                      {m.value === "loyalty" && !loyaltyDisabled ? ` · ${formatKs(loyaltyLeft)} left` : ""}
                    </span>
                  </span>
                </label>
              );
            })}
          </RadioGroup>

          <h3 className="type-label-semibold text-foreground">Quick amounts</h3>
          <div role="group" aria-label="Quick amounts" className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" className="rounded-full" disabled={remaining <= 0} onClick={() => add(remaining)}>
              Exact
            </Button>
            {QUICK.map((a) => (
              <Button key={a} type="button" variant="outline" size="sm" className="rounded-full" disabled={remaining <= 0} onClick={() => add(a)}>
                {a.toLocaleString("en")}
              </Button>
            ))}
          </div>

          {payments.length ? (
            <Button type="button" variant="link" size="sm" className="self-start px-0" onClick={() => onPaymentsChange([])}>
              Clear payments
            </Button>
          ) : null}
        </div>

        <form onSubmit={submitEntry} className="flex flex-col gap-3 xl:w-76">
          <Label htmlFor={`${id}-amount`} className="type-label-semibold">
            Amount in {PAYMENT_LABEL[method]}
          </Label>
          <div className="flex gap-2">
            <Input
              id={`${id}-amount`}
              inputMode="numeric"
              placeholder={remaining > 0 ? remaining.toLocaleString("en") : "0"}
              value={entry ? Number(entry).toLocaleString("en") : ""}
              onChange={(e) => setEntry(e.target.value.replace(/\D/g, "").slice(0, 9))}
            />
            <Button type="submit" variant="secondary" disabled={!entry || remaining <= 0}>
              Add
            </Button>
          </div>
          {/* Number pad (Figma: Molecules/Number Pad). "000" replaces "." — kyat has no decimals. */}
          <div role="group" aria-label="Number pad" className="grid grid-cols-3 gap-2">
            {KEYS.map((k) => (
              <Button
                key={k}
                type="button"
                variant="outline"
                className="h-12 type-body-large"
                aria-label={k === "back" ? "Delete last digit" : k}
                onClick={() => press(k)}
              >
                {k === "back" ? <Icon name="backspace" size="md" /> : k}
              </Button>
            ))}
          </div>
        </form>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-end gap-2">
        {remaining > 0 ? <p className="mr-auto type-body-small text-muted-foreground">Take {formatKs(remaining)} more to complete.</p> : null}
        <Button type="button" variant="outline" onClick={onBack} disabled={busy}>
          Back
        </Button>
        <Button type="button" size="lg" disabled={remaining > 0 || busy} onClick={complete} leadingIcon={busy ? <Spinner size="sm" aria-hidden="true" /> : undefined}>
          {busy ? "Completing…" : "Complete order"}
        </Button>
      </div>
    </section>
  );
}
