import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "./Textarea";

const meta = {
  title: "Atoms/Textarea",
  component: Textarea,
  args: { placeholder: "Type here…" },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-76" } },
} satisfies Meta<typeof Textarea>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
export const Error: StoryObj<typeof meta> = { args: { "aria-invalid": true } };
export const Disabled: StoryObj<typeof meta> = { args: { disabled: true } };
