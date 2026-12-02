import { useEffect } from "react";
import { Card, Skeleton } from "@betterone/ui";
import type { StockItem } from "./data/dashboard";
import { StockTableCard, type StockTableCardProps } from "./components/StockTableCard";
import { ItemDetailSheet, type ItemEdit } from "./components/ItemDetailSheet";

/** Link to an item's detail view on the Items page. */
export const itemDetailHref = (item: Pick<StockItem, "sku">) => `/items?item=${encodeURIComponent(item.sku)}`;

export interface ItemsPageProps extends Pick<StockTableCardProps, "onAddItem" | "onExport" | "onItemAction"> {
  /** `null` while loading. */
  items: StockItem[] | null;
  /** Item code whose detail sheet is open, or `null`. */
  openSku: string | null;
  onOpenSkuChange: (sku: string | null) => void;
  onSave: (item: StockItem, edit: ItemEdit) => Promise<void>;
}

/**
 * Inventory Items (Figma: Inventory / Items + detail sheet, node 29:3379): the stock table, and the
 * Item Detail Sheet for one item. The open item lives in the URL (`?item=BEV-001`), so it can be
 * linked to — the Dashboard's "Edit item" action does that.
 */
export function ItemsPage({ items, openSku, onOpenSkuChange, onSave, ...tableActions }: ItemsPageProps) {
  const openItem = (openSku && items?.find((i) => i.sku === openSku)) || null;

  useEffect(() => {
    document.title = openItem ? `${openItem.name} · Items · Shwe Retail Inventory` : "Items · Shwe Retail Inventory";
  }, [openItem]);

  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-5 p-4 lg:p-6" aria-busy={items === null}>
      <div className="flex flex-col gap-1">
        <h1 className="type-heading-h2 text-foreground">Items</h1>
        <p className="type-body-default text-muted-foreground">Select an item to see its stock and valuation details.</p>
      </div>

      {items ? (
        <StockTableCard
          items={items}
          itemHref={itemDetailHref}
          onOpenItem={(item) => onOpenSkuChange(item.sku)}
          {...tableActions}
        />
      ) : (
        <Card className="gap-4 p-5" aria-hidden="true">
          <Skeleton shape="line-short" className="h-6" />
          <Skeleton shape="line" className="h-control-md" />
          <Skeleton shape="rectangle" className="h-64" />
        </Card>
      )}

      <ItemDetailSheet item={openItem} onOpenChange={(open) => !open && onOpenSkuChange(null)} onSave={onSave} />
    </div>
  );
}
