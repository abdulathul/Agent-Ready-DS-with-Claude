// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=127-197
// source=src/components/table/Table.tsx
// component=Table
// Header row → TableHeader/TableHead · body rows → TableBody/TableRow/TableCell · footer row → TableFooter.
import figma from "figma";

export default {
  example: figma.code`<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Item</TableHead>
      <TableHead>Code</TableHead>
      <TableHead>Qty</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {rows.map((row) => (
      <TableRow key={row.id} data-state={row.id === selectedId ? "selected" : undefined}>
        <TableCell>{row.item}</TableCell>
        <TableCell>{row.code}</TableCell>
        <TableCell>{row.qty}</TableCell>
        <TableCell className="text-right">{row.amount}</TableCell>
      </TableRow>
    ))}
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={3}>Total</TableCell>
      <TableCell className="text-right">{total}</TableCell>
    </TableRow>
  </TableFooter>
</Table>`,
  imports: ['import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@betterone/ui"'],
  id: "table",
  metadata: { nestable: false },
};
