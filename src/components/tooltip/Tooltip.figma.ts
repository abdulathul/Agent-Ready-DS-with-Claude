// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=14-590
// source=src/components/tooltip/Tooltip.tsx
// component=Tooltip
// Text → content · Side → side. Wrap the focusable element that should show the hint.
import figma from "figma";
const instance = figma.selectedInstance;
const text = instance.getString("Text");
const side = instance.getEnum("Side", { Top: "top", Bottom: "bottom" });

export default {
  example: figma.code`<Tooltip content="${text}"${side !== "top" ? figma.code` side="${side}"` : ""}>
  <Button variant="outline">Trigger</Button>
</Tooltip>`,
  imports: ['import { Button, Tooltip } from "@betterone/ui"'],
  id: "tooltip",
  metadata: { nestable: true },
};
