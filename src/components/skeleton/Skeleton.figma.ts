// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=15-59
// source=src/components/skeleton/Skeleton.tsx
// component=Skeleton
import figma from "figma";
const instance = figma.selectedInstance;
const shape = instance.getEnum("Shape", { Line: "line", "Line Short": "line-short", Circle: "circle", Rectangle: "rectangle" });

export default {
  example: figma.code`<Skeleton${shape !== "line" ? figma.code` shape="${shape}"` : ""} />`,
  imports: ['import { Skeleton } from "@betterone/ui"'],
  id: "skeleton",
  metadata: { nestable: true },
};
