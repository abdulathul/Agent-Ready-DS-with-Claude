import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Badge, Input, Label, RadioGroup, RadioGroupItem, cn } from "@betterone/ui";
import { Icon } from "@betterone/ui/icons";
import { ITEM_GROUPS, stockStatus, type StockItem } from "../../data/dashboard";
import { formatKs } from "../../lib/format";
import type { Language } from "./PosTopbar";

export const itemLabel = (item: StockItem, language: Language) => (language === "my" && item.nameMy) || item.name;

/** Sellable item tile (Figma: Molecules/POS Item Card). Tapping adds one to the order. */
function PosItemCard({ item, inOrder, language, onAdd }: { item: StockItem; inOrder: number; language: Language; onAdd: () => void }) {
  const out = stockStatus(item) === "out-of-stock";
  const left = item.qty - inOrder;
  const name = itemLabel(item, language);
  return (
    <button
      type="button"
      onClick={onAdd}
      disabled={out || left <= 0}
      aria-label={`Add ${item.name}, ${formatKs(item.price)}${out ? ", out of stock" : `, ${left} left`}${inOrder ? `, ${inOrder} in order` : ""}`}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-lg border border-border bg-card text-left text-card-foreground transition-colors",
        "hover:border-primary focus-visible:outline-2 focus-visible:outline-ring active:bg-accent",
        "disabled:cursor-not-allowed disabled:hover:border-border",
      )}
    >
      <span className={cn("grid h-28 w-full place-items-center bg-secondary text-secondary-foreground", out && "opacity-50")}>
        {item.image ? <img src={item.image} alt="" className="size-full object-cover" /> : <Icon name="package" size="lg" />}
      </span>
      {inOrder ? (
        <span aria-hidden="true" className="absolute right-2 top-2 grid h-6 min-w-6 place-items-center rounded-full bg-primary px-1.5 type-caption-default text-primary-foreground">
          {inOrder}
        </span>
      ) : null}
      <span className="flex w-full flex-col gap-0.5 p-3">
        <span lang={name === item.nameMy ? "my" : undefined} className="truncate type-label-medium text-foreground">
          {name}
        </span>
        <span className="flex items-center justify-between gap-2">
          <span className="type-label-semibold text-foreground tabular-nums">{formatKs(item.price)}</span>
          {out ? <Badge variant="destructive">Out</Badge> : <span className="type-caption-regular text-muted-foreground">{left} left</span>}
        </span>
      </span>
    </button>
  );
}

/** Search + category chips + item grid (Figma: Items pane). "/" focuses search. */
export function ItemPane({
  items,
  quantities,
  language,
  onAdd,
}: {
  items: StockItem[];
  /** Units of each item code already in the order. */
  quantities: Record<string, number>;
  language: Language;
  onAdd: (item: StockItem) => void;
}) {
  const id = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (group === "all" || i.group === group) &&
        (!q || i.name.toLowerCase().includes(q) || i.sku.toLowerCase().includes(q) || (i.nameMy ?? "").includes(query.trim())),
    );
  }, [items, query, group]);

  // Enter in search adds the single match — handy with a barcode scanner.
  const onSearchKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    const exact = items.find((i) => i.sku.toLowerCase() === query.trim().toLowerCase());
    const pick = exact ?? (shown.length === 1 ? shown[0] : undefined);
    if (pick && stockStatus(pick) !== "out-of-stock") {
      onAdd(pick);
      setQuery("");
    }
  };

  return (
    <section aria-label="Items" className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border p-4">
        <div className="relative">
          <Label htmlFor={`${id}-search`} className="sr-only">
            Search items
          </Label>
          <Icon name="magnifying-glass" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={searchRef}
            id={`${id}-search`}
            type="search"
            placeholder="Search item, code or barcode"
            aria-keyshortcuts="/"
            className="pl-9 md:pr-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onSearchKey}
          />
          <kbd aria-hidden="true" className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-sm border border-border bg-muted px-1.5 type-caption-default text-muted-foreground md:block">
            /
          </kbd>
        </div>
        <RadioGroup value={group} onValueChange={setGroup} aria-label="Category" className="flex flex-wrap gap-2">
          {["all", ...ITEM_GROUPS].map((g) => (
            <label
              key={g}
              htmlFor={`${id}-${g}`}
              className={cn(
                "grid min-h-8 cursor-pointer place-items-center rounded-full border border-border px-3 py-1 type-label-medium text-foreground transition-colors hover:bg-accent",
                "has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-primary-foreground has-[[data-state=checked]]:type-label-semibold",
                "has-focus-visible:outline-2 has-focus-visible:outline-ring",
              )}
            >
              <RadioGroupItem id={`${id}-${g}`} value={g} className="sr-only" />
              {g === "all" ? "All" : g}
            </label>
          ))}
        </RadioGroup>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {shown.length === 0 ? (
          <p className="py-10 text-center type-body-small text-muted-foreground">No items match. Try another name or code.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {shown.map((item) => (
              <li key={item.sku} className="grid">
                <PosItemCard item={item} inOrder={quantities[item.sku] ?? 0} language={language} onAdd={() => onAdd(item)} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
