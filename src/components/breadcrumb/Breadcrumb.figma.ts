// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=12-73
// source=src/components/breadcrumb/Breadcrumb.tsx
// component=Breadcrumb
// Text layers left to right: ancestors become links, the last one is the current page.
import figma from "figma";
const instance = figma.selectedInstance;
const texts = instance.findLayers((n) => n.type === "TEXT");
const t = (i: number) => { const n = texts[i]; return n && n.type === "TEXT" ? n.textContent : ""; };
const a = t(0), b = t(1), c = t(2);

export default {
  example: figma.code`<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="#">${a}</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbLink href="#">${b}</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>${c}</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  imports: ['import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@betterone/ui"'],
  id: "breadcrumb",
  metadata: { nestable: true },
};
