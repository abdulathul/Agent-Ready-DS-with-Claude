// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=14-551
// source=src/components/pagination/Pagination.tsx
// component=Pagination
import figma from "figma";
const instance = figma.selectedInstance;
const links = instance.findConnectedInstances((n) => n.codeConnectId() === "pagination-link");
const s = (i: number) => (links[i] ? links[i].executeTemplate().example : undefined);
const l0 = s(0), l1 = s(1), l2 = s(2), l3 = s(3), l4 = s(4), l5 = s(5), l6 = s(6);

export default {
  example: figma.code`<Pagination>
  <PaginationContent>
    ${l0}
    ${l1}
    ${l2}
    ${l3}
    ${l4}
    ${l5}
    ${l6}
  </PaginationContent>
</Pagination>`,
  imports: ['import { Pagination, PaginationContent } from "@betterone/ui"'],
  id: "pagination",
  metadata: { nestable: true },
};
