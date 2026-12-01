// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-110
// source=src/components/field/Field.tsx
// component=Field
// Figma "Molecules/Field" → <Field label hint|error disabled>{control}</Field>.
// The nested Label and Input are read from the instance; the control renders via its own template.
import figma from "figma";
const instance = figma.selectedInstance;

const state = instance.getEnum("State", { Default: "default", Error: "error", Disabled: "disabled" });
const labelNode = instance.findInstance("Atoms/Label");
let label = "Label";
if (labelNode && labelNode.type === "INSTANCE") label = String(labelNode.executeTemplate().metadata?.props?.text ?? "Label");
const hintNode = instance.findText("Hint");
const hint = hintNode && hintNode.type === "TEXT" ? hintNode.textContent : "";
const control = instance.findInstance("Atoms/Input");
let controlCode;
if (control && control.type === "INSTANCE") controlCode = control.executeTemplate().example;

export default {
  example: figma.code`<Field label="${label}"${state === "error" ? figma.code` error="${hint}"` : figma.code` hint="${hint}"`}${state === "disabled" ? " disabled" : ""}>
  ${controlCode}
</Field>`,
  imports: ['import { Field } from "@betterone/ui"'],
  id: "field",
  metadata: { nestable: true },
};
