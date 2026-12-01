// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-156
// source=src/components/badge/Badge.tsx
// component=Badge
// Variant → variant · Label → children · Show icon → icon (the nested Icon instance).
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
const variant = instance.getEnum("Variant", {
  Default: "default",
  Secondary: "secondary",
  Outline: "outline",
  Destructive: "destructive",
  Success: "success",
  Warning: "warning",
  Info: "info",
});
let iconCode;
if (instance.getBoolean("Show icon")) {
  const icon = instance.findInstance("Icon");
  if (icon && icon.type === "INSTANCE") iconCode = icon.executeTemplate().example;
}

export default {
  example: figma.code`<Badge${variant !== "default" ? figma.code` variant="${variant}"` : ""}${iconCode ? figma.code` icon={${iconCode}}` : ""}>${label}</Badge>`,
  imports: ['import { Badge } from "@betterone/ui"'],
  id: "badge",
  metadata: { nestable: true },
};
