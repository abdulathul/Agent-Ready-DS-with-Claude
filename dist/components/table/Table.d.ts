import { ComponentProps } from 'react';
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
export declare function Table({ className, ...props }: ComponentProps<"table">): import('react').JSX.Element;
export declare function TableHeader({ className, ...props }: ComponentProps<"thead">): import('react').JSX.Element;
export declare function TableBody({ className, ...props }: ComponentProps<"tbody">): import('react').JSX.Element;
export declare function TableFooter({ className, ...props }: ComponentProps<"tfoot">): import('react').JSX.Element;
export declare function TableRow({ className, ...props }: ComponentProps<"tr">): import('react').JSX.Element;
export declare function TableHead({ className, ...props }: ComponentProps<"th">): import('react').JSX.Element;
export declare function TableCell({ className, ...props }: ComponentProps<"td">): import('react').JSX.Element;
export declare function TableCaption({ className, ...props }: ComponentProps<"caption">): import('react').JSX.Element;
