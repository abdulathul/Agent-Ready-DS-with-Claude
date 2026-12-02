import { Badge, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@betterone/ui";
import { PAYMENT_LABEL, type Sale } from "../../data/pos";
import { formatKs } from "../../lib/format";

const time = new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit" });

/** Sales completed at this counter during the shift, newest first. */
export function RecentOrdersSheet({ open, onOpenChange, sales }: { open: boolean; onOpenChange: (o: boolean) => void; sales: Sale[] }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Recent orders</SheetTitle>
          <SheetDescription>Sales at this counter during the current shift.</SheetDescription>
        </SheetHeader>
        {sales.length === 0 ? (
          <p className="type-body-small text-muted-foreground">No sales yet this shift.</p>
        ) : (
          <ul className="flex flex-col">
            {sales.map((s) => (
              <li key={s.number} className="flex items-start justify-between gap-3 border-b border-border py-3">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="type-label-semibold text-foreground">{s.number}</span>
                  <span className="truncate type-caption-regular text-muted-foreground">
                    {time.format(s.at)} · {s.customer.name} · {s.lines.reduce((n, l) => n + l.qty, 0)} units
                  </span>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="type-label-semibold text-foreground tabular-nums">{formatKs(s.total)}</span>
                  <Badge variant="secondary">{[...new Set(s.payments.map((p) => PAYMENT_LABEL[p.method]))].join(" + ")}</Badge>
                </div>
              </li>
            ))}
          </ul>
        )}
      </SheetContent>
    </Sheet>
  );
}
