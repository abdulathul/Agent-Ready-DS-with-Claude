import { useEffect, useId, useMemo, useRef, useState, type MouseEvent } from "react";
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  Input,
  Label,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@betterone/ui";
import { Icon } from "@betterone/ui/icons";
import { ITEM_GROUPS, STOCK_STATUS_LABEL, stockStatus, type StockItem, type StockStatus } from "../data/dashboard";
import { formatKs, pageRange } from "../lib/format";
import { storeProductUrl } from "../../../shared/links";

const STATUS_BADGE: Record<StockStatus, "success" | "warning" | "destructive"> = {
  "in-stock": "success",
  "low-stock": "warning",
  "out-of-stock": "destructive",
};

export type ItemAction = "edit" | "adjust" | "delete";

export interface StockTableCardProps {
  items: StockItem[];
  /** Rows per page. @default 5 */
  pageSize?: number;
  onAddItem?: () => void;
  /** Called with the selected items, or every filtered item when nothing is selected. */
  onExport?: (items: StockItem[]) => void;
  onItemAction?: (action: ItemAction, item: StockItem) => void;
  /** Makes each item name a link, e.g. to its detail view. */
  itemHref?: (item: StockItem) => string;
  /** Opens an item in place instead of following `itemHref` (plain left click only). */
  onOpenItem?: (item: StockItem) => void;
  /** Card title. @default "Items" */
  title?: string;
}

/**
 * Searchable, filterable, paged stock table in a card
 * (Figma: Organisms/Stock Table Card = Molecules/Toolbar + Stock Table Rows + Pagination).
 * Search matches name or item code; press "/" anywhere to jump to it.
 */
export function StockTableCard({ items, pageSize = 5, onAddItem, onExport, onItemAction, itemHref, onOpenItem, title = "Items" }: StockTableCardProps) {
  const searchId = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(() => new Set());

  // "/" focuses the search box (Figma shows the Kbd hint) unless the user is typing somewhere.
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (group === "all" || item.group === group) &&
        (status === "all" || stockStatus(item) === status) &&
        (!q || item.name.toLowerCase().includes(q) || item.sku.toLowerCase().includes(q)),
    );
  }, [items, query, group, status]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const rows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const selectedOnPage = rows.filter((r) => selected.has(r.id)).length;
  const headerChecked = rows.length > 0 && selectedOnPage === rows.length ? true : selectedOnPage > 0 ? "indeterminate" : false;
  const selectedInView = filtered.filter((r) => selected.has(r.id)).length;

  const resetPaging = () => setPage(1);
  const toggleRow = (id: string, on: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  const togglePage = (on: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      rows.forEach((r) => (on ? next.add(r.id) : next.delete(r.id)));
      return next;
    });
  const goTo = (target: number) => (e: MouseEvent) => {
    e.preventDefault();
    if (target >= 1 && target <= pageCount) setPage(target);
  };
  const clearFilters = () => {
    setQuery("");
    setGroup("all");
    setStatus("all");
    resetPaging();
  };

  return (
    <Card className="gap-4 p-5">
      <CardHeader className="gap-1">
        <CardTitle>{title}</CardTitle>
        <CardDescription>Manage products, stock levels and prices.</CardDescription>
      </CardHeader>

      <div role="toolbar" aria-label="Filter items" className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-60 flex-1">
          <Label htmlFor={searchId} className="sr-only">
            Search items
          </Label>
          <Icon name="magnifying-glass" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={searchRef}
            id={searchId}
            type="search"
            placeholder="Search item, code or barcode"
            aria-keyshortcuts="/"
            className="pl-9 pr-9"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              resetPaging();
            }}
          />
          <kbd
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded-sm border border-border bg-muted px-1.5 type-caption-default text-muted-foreground"
          >
            /
          </kbd>
        </div>
        <Select
          value={group}
          onValueChange={(v) => {
            setGroup(v);
            resetPaging();
          }}
        >
          <SelectTrigger aria-label="Group" className="w-full sm:w-45">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All groups</SelectItem>
            {ITEM_GROUPS.map((g) => (
              <SelectItem key={g} value={g}>
                {g}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={status}
          onValueChange={(v) => {
            setStatus(v);
            resetPaging();
          }}
        >
          <SelectTrigger aria-label="Stock status" className="w-full sm:w-45">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {(Object.keys(STOCK_STATUS_LABEL) as StockStatus[]).map((s) => (
              <SelectItem key={s} value={s}>
                {STOCK_STATUS_LABEL[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={() => onExport?.(selectedInView ? filtered.filter((r) => selected.has(r.id)) : filtered)}>
          Export
        </Button>
        <Button leadingIcon={<Icon name="plus" />} onClick={onAddItem}>
          Add item
        </Button>
      </div>

      <Table aria-label="Items" aria-describedby={`${searchId}-status`}>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-10">
              <Checkbox
                aria-label="Select all items on this page"
                checked={headerChecked}
                disabled={rows.length === 0}
                onCheckedChange={(v) => togglePage(v === true)}
              />
            </TableHead>
            <TableHead>Item</TableHead>
            <TableHead className="w-25">Group</TableHead>
            <TableHead className="w-18 text-right">Qty</TableHead>
            <TableHead className="w-30">Status</TableHead>
            <TableHead className="w-25 text-right">Price</TableHead>
            <TableHead className="w-12">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={7} className="h-32 text-center">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-muted-foreground">No items match your search.</span>
                  <Button variant="link" size="sm" onClick={clearFilters}>
                    Clear filters
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            rows.map((item) => {
              const isSelected = selected.has(item.id);
              const s = stockStatus(item);
              return (
                <TableRow key={item.id} data-state={isSelected ? "selected" : undefined}>
                  <TableCell>
                    <Checkbox aria-label={`Select ${item.name}`} checked={isSelected} onCheckedChange={(v) => toggleRow(item.id, v === true)} />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-secondary text-secondary-foreground">
                        <Icon name="package" />
                      </div>
                      <div className="flex min-w-0 flex-col">
                        {itemHref ? (
                          <a
                            href={itemHref(item)}
                            onClick={(e) => {
                              if (!onOpenItem || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                              e.preventDefault();
                              onOpenItem(item);
                            }}
                            className="truncate rounded-sm type-label-medium text-foreground underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                          >
                            {item.name}
                          </a>
                        ) : (
                          <span className="truncate type-label-medium text-foreground">{item.name}</span>
                        )}
                        <span className="type-caption-regular text-muted-foreground">{item.sku}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{item.group}</TableCell>
                  <TableCell className="text-right tabular-nums">{item.qty}</TableCell>
                  <TableCell>
                    <Badge variant={STATUS_BADGE[s]}>{STOCK_STATUS_LABEL[s]}</Badge>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-right type-label-semibold tabular-nums">{formatKs(item.price)}</TableCell>
                  <TableCell className="px-1">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <IconButton variant="ghost" icon={<Icon name="dots-three" />} aria-label={`Actions for ${item.name}`} />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem icon={<Icon name="pencil-simple" />} onSelect={() => onItemAction?.("edit", item)}>
                          Edit item
                        </DropdownMenuItem>
                        <DropdownMenuItem icon={<Icon name="arrows-left-right" />} onSelect={() => onItemAction?.("adjust", item)}>
                          Adjust stock
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          icon={<Icon name="arrow-square-out" />}
                          onSelect={() => window.open(storeProductUrl(item.slug), "_blank", "noopener,noreferrer")}
                        >
                          View in store
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive" icon={<Icon name="trash" />} onSelect={() => onItemAction?.("delete", item)}>
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${searchId}-status`} aria-live="polite" className="type-caption-regular text-muted-foreground">
          {selectedInView} of {filtered.length} selected
        </p>
        {pageCount > 1 ? (
          <Pagination className="w-auto justify-start sm:justify-end">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href={`?page=${currentPage - 1}`}
                  aria-disabled={currentPage === 1 || undefined}
                  tabIndex={currentPage === 1 ? -1 : undefined}
                  onClick={goTo(currentPage - 1)}
                >
                  <span className="hidden sm:inline">Previous</span>
                </PaginationPrevious>
              </PaginationItem>
              {pageRange(currentPage, pageCount).map((p, i) =>
                p === "ellipsis" ? (
                  <PaginationItem key={`gap-${i}`}>
                    <PaginationEllipsis />
                  </PaginationItem>
                ) : (
                  <PaginationItem key={p}>
                    <PaginationLink href={`?page=${p}`} isActive={p === currentPage} onClick={goTo(p)}>
                      {p}
                    </PaginationLink>
                  </PaginationItem>
                ),
              )}
              <PaginationItem>
                <PaginationNext
                  href={`?page=${currentPage + 1}`}
                  aria-disabled={currentPage === pageCount || undefined}
                  tabIndex={currentPage === pageCount ? -1 : undefined}
                  onClick={goTo(currentPage + 1)}
                >
                  <span className="hidden sm:inline">Next</span>
                </PaginationNext>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        ) : null}
      </div>
    </Card>
  );
}
