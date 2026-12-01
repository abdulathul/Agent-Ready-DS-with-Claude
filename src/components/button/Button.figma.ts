// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=8-434
// source=src/components/button/Button.tsx
// component=Button
//
// Figma "Atoms/Button" → <Button>. Property rule (CLAUDE.md §2):
//   Variant → variant · Size → size · State=Disabled → disabled (Hover/Focus are CSS states, not props)
//   Label → children · Show leading icon + Leading icon → leadingIcon · same for trailing
// Defaults (variant="default", size="md") are left out of the snippet.
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
const variant = instance.getEnum("Variant", {
  Default: "default",
  Secondary: "secondary",
  Outline: "outline",
  Ghost: "ghost",
  Destructive: "destructive",
  Link: "link",
});
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const disabled = instance.getEnum("State", { Default: false, Hover: false, Focus: false, Disabled: true });

const leading = instance.getBoolean("Show leading icon") ? instance.getInstanceSwap("Leading icon") : null;
let leadingCode;
if (leading && leading.type === "INSTANCE") leadingCode = leading.executeTemplate().example;

const trailing = instance.getBoolean("Show trailing icon") ? instance.getInstanceSwap("Trailing icon") : null;
let trailingCode;
if (trailing && trailing.type === "INSTANCE") trailingCode = trailing.executeTemplate().example;

export default {
  example: figma.code`<Button${variant !== "default" ? figma.code` variant="${variant}"` : ""}${size !== "md" ? figma.code` size="${size}"` : ""}${disabled ? " disabled" : ""}${leadingCode ? figma.code` leadingIcon={${leadingCode}}` : ""}${trailingCode ? figma.code` trailingIcon={${trailingCode}}` : ""}>
  ${label}
</Button>`,
  imports: ['import { Button } from "@betterone/ui"'],
  id: "button",
  metadata: { nestable: true },
};
