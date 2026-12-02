import { useState, type FormEvent } from "react";
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  IconButton,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  cn,
} from "@betterone/ui";
import { Icon } from "@betterone/ui/icons";
import type { StockItem } from "../../data/dashboard";
import { TAX_RATE, orderTotals, type Customer, type OrderLine } from "../../data/pos";
import { formatKs } from "../../lib/format";
import { itemLabel } from "./ItemPane";
import type { Language } from "./PosTopbar";

/** − / qty / + (Figma: Molecules/Quantity Stepper). At 1, "−" removes the line. */
function QuantityStepper({ name, qty, max, onChange }: { name: string; qty: number; max: number; onChange: (qty: number) => void }) {
  return (
    <div role="group" aria-label={`Quantity of ${name}`} className="flex items-center rounded-md border border-input">
      <IconButton
        variant="ghost"
        size="sm"
        icon={<Icon name={qty <= 1 ? "trash" : "minus"} size="xs" />}
        aria-label={qty <= 1 ? `Remove ${name}` : `Decrease quantity of ${name}`}
        onClick={() => onChange(qty - 1)}
      />
      <output aria-live="polite" className="w-8 text-center type-label-semibold text-foreground tabular-nums">
        {qty}
      </output>
      <IconButton
        variant="ghost"
        size="sm"
        icon={<Icon name="plus" size="xs" />}
        aria-label={`Increase quantity of ${name}`}
        disabled={qty >= max}
        onClick={() => onChange(qty + 1)}
      />
    </div>
  );
}

function AddCustomerDialog({ open, onOpenChange, onAdd }: { open: boolean; onOpenChange: (o: boolean) => void; onAdd: (c: Customer) => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string>();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Enter the customer's name");
      return;
    }
    onAdd({ id: `c-${Date.now()}`, name: name.trim(), phone: phone.trim() || undefined });
    setName("");
    setPhone("");
    setError(undefined);
    onOpenChange(false);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add customer</DialogTitle>
          <DialogDescription>They'll be attached to this order.</DialogDescription>
        </DialogHeader>
        <form noValidate onSubmit={submit} className="flex flex-col gap-4">
          <Field label="Name" error={error} required>
            <Input value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
          </Field>
          <Field label="Phone" hint="Optional">
            <Input type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09 7xx xxx xxx" />
          </Field>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Add customer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export interface CartPanelProps {
  lines: OrderLine[];
  items: StockItem[];
  language: Language;
  /** Most recently changed line; highlighted (Figma: first line on muted). */
  activeSku: string | null;
  onQtyChange: (sku: string, qty: number) => void;
  customers: Customer[];
  customerId: string;
  onCustomerChange: (id: string) => void;
  onAddCustomer: (c: Customer) => void;
  onCheckout: () => void;
  /** Hide the Checkout button (on the payment step). */
  hideCheckout?: boolean;
}

/** The order being rung up (Figma: Organisms/Cart Panel). */
export function CartPanel({ lines, items, language, activeSku, onQtyChange, customers, customerId, onCustomerChange, onAddCustomer, onCheckout, hideCheckout }: CartPanelProps) {
  const [adding, setAdding] = useState(false);
  const { net, tax, total } = orderTotals(lines, items);

  return (
    <section aria-labelledby="order-heading" className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm lg:w-100 lg:shrink-0">
      <div className="flex flex-col gap-3 border-b border-border p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="order-heading" className="type-heading-h4 text-foreground">
            Current order
          </h2>
          <Badge variant="secondary">
            {lines.length} {lines.length === 1 ? "item" : "items"}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Select value={customerId} onValueChange={onCustomerChange}>
            <SelectTrigger aria-label="Customer" className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {customers.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <IconButton variant="outline" icon={<Icon name="user-plus" />} aria-label="Add customer" onClick={() => setAdding(true)} />
        </div>
      </div>

      <div className="min-h-40 flex-1 overflow-y-auto">
        {lines.length === 0 ? (
          <p className="px-4 py-10 text-center type-body-small text-muted-foreground">No items yet. Tap an item to add it.</p>
        ) : (
          <ul aria-label="Order lines">
            {lines.map((line) => {
              const item = items.find((i) => i.sku === line.sku);
              if (!item) return null;
              const name = itemLabel(item, language);
              return (
                <li
                  key={line.sku}
                  className={cn("flex items-center gap-3 border-b border-border px-4 py-3", line.sku === activeSku && "bg-muted")}
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span lang={name === item.nameMy ? "my" : undefined} className="truncate type-label-medium text-foreground">
                      {name}
                    </span>
                    <span className="type-caption-regular text-muted-foreground tabular-nums">
                      {line.qty} × {formatKs(item.price)}
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="type-label-semibold text-foreground tabular-nums">{formatKs(item.price * line.qty)}</span>
                    <QuantityStepper name={item.name} qty={line.qty} max={item.qty} onChange={(q) => onQtyChange(item.sku, q)} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="flex flex-col gap-2 border-t border-border p-4">
        <dl className="flex flex-col">
          <div className="flex items-center justify-between py-1 type-body-small">
            <dt className="text-muted-foreground">Net total</dt>
            <dd className="text-foreground tabular-nums">{formatKs(net)}</dd>
          </div>
          <div className="flex items-center justify-between py-1 type-body-small">
            <dt className="text-muted-foreground">Commercial tax ({Math.round(TAX_RATE * 100)}%)</dt>
            <dd className="text-foreground tabular-nums">{formatKs(tax)}</dd>
          </div>
          <div className="flex items-center justify-between py-1 text-foreground">
            <dt className="type-label-semibold">Grand total</dt>
            <dd className="type-heading-h3 tabular-nums">{formatKs(total)}</dd>
          </div>
        </dl>
        {hideCheckout ? null : (
          <Button size="lg" className="w-full" disabled={lines.length === 0} onClick={onCheckout}>
            Checkout
          </Button>
        )}
      </div>

      <AddCustomerDialog
        open={adding}
        onOpenChange={setAdding}
        onAdd={(c) => {
          onAddCustomer(c);
          onCustomerChange(c.id);
        }}
      />
    </section>
  );
}
