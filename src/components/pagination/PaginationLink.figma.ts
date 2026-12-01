// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=14-550
// source=src/components/pagination/Pagination.tsx
// component=PaginationLink
// Type → which component · State=Active → isActive · State=Disabled → aria-disabled.
import figma from "figma";
const instance = figma.selectedInstance;
const type = instance.getEnum("Type", { Number: "number", Previous: "previous", Next: "next", Ellipsis: "ellipsis" });
const state = instance.getEnum("State", { Default: "default", Hover: "default", Active: "active", Disabled: "disabled" });
const l = instance.findText("Label");
const label = l && l.type === "TEXT" ? l.textContent : "1";
const dis = state === "disabled" ? " aria-disabled" : "";

let example;
if (type === "previous") example = figma.code`<PaginationItem><PaginationPrevious href="#"${dis} /></PaginationItem>`;
else if (type === "next") example = figma.code`<PaginationItem><PaginationNext href="#"${dis} /></PaginationItem>`;
else if (type === "ellipsis") example = figma.code`<PaginationItem><PaginationEllipsis /></PaginationItem>`;
else example = figma.code`<PaginationItem><PaginationLink href="#"${state === "active" ? " isActive" : ""}${dis}>${label}</PaginationLink></PaginationItem>`;

export default {
  example,
  imports: ['import { PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@betterone/ui"'],
  id: "pagination-link",
  metadata: { nestable: true },
};
