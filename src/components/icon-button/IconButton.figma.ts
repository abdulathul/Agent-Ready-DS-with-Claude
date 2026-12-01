// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=8-579
// source=src/components/icon-button/IconButton.tsx
// component=IconButton
//
// Figma "Atoms/Icon Button" → <IconButton>.
//   Variant → variant · Size → size · State=Disabled → disabled · Icon → icon
// aria-label has no Figma property: the snippet reminds you to describe the action.
import figma from "figma";
const instance = figma.selectedInstance;

const variant = instance.getEnum("Variant", {
  Default: "default",
  Secondary: "secondary",
  Outline: "outline",
  Ghost: "ghost",
  Destructive: "destructive",
});
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const disabled = instance.getEnum("State", { Default: false, Hover: false, Focus: false, Disabled: true });

const icon = instance.getInstanceSwap("Icon");
let iconCode;
if (icon && icon.type === "INSTANCE") iconCode = icon.executeTemplate().example;

export default {
  example: figma.code`<IconButton${variant !== "default" ? figma.code` variant="${variant}"` : ""}${size !== "md" ? figma.code` size="${size}"` : ""}${disabled ? " disabled" : ""}${iconCode ? figma.code` icon={${iconCode}}` : ""} aria-label="Describe the action" />`,
  imports: ['import { IconButton } from "@betterone/ui"'],
  id: "icon-button",
  metadata: { nestable: true },
};
