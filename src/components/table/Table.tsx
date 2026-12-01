import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

/**
 * Data table (Figma: Molecules/Table, rows: Molecules/Table Row). Rounded bordered container;
 * header in Label/Medium muted, body in Body/Small, footer on muted in Label/Semibold.
 * Row hover → `muted`; selected row (`data-state="selected"`) → `accent`.
 *
 * Figma → code: Table Row `Type=Header` → TableHeader/TableHead · `Body` → TableBody/TableCell ·
 * `Footer` → TableFooter · `State=Selected` → `data-state="selected"` on TableRow.
 *
 * @example
 * <Table>
 *   <TableHeader><TableRow><TableHead>Item</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader>
 *   <TableBody><TableRow><TableCell>Iced Milk Tea</TableCell><TableCell className="text-right">3,500 Ks</TableCell></TableRow></TableBody>
 * </Table>
 */
export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto rounded-lg border border-border bg-background">
      <table data-slot="table" className={cn("w-full caption-bottom border-collapse", className)} {...props} />
    </div>
  );
}
export function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn(className)} {...props} />;
}
export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
}
export function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return <tfoot data-slot="table-footer" className={cn("border-t border-border bg-muted type-label-semibold [&>tr]:last:border-b-0", className)} {...props} />;
}
export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn("border-b border-border transition-colors hover:bg-muted data-[state=selected]:bg-accent", className)}
      {...props}
    />
  );
}
export function TableHead({ className, ...props }: ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn("h-10 whitespace-nowrap px-3 py-2 text-left align-middle type-label-medium text-muted-foreground", className)}
      {...props}
    />
  );
}
export function TableCell({ className, ...props }: ComponentProps<"td">) {
  return <td data-slot="table-cell" className={cn("h-10 px-3 py-2 align-middle type-body-small text-foreground", className)} {...props} />;
}
export function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("mt-3 type-caption-regular text-muted-foreground", className)} {...props} />;
}
