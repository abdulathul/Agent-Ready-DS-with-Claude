import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about Gaga DS utilities so later classes correctly replace earlier ones:
// `type-*` = one Figma text style (only one can apply), `z-dropdown` … = elevation layers.
const twMerge = extendTailwindMerge<"type-style">({
  extend: {
    classGroups: {
      "type-style": [{ type: [(value: string) => /^[a-z0-9-]+$/.test(value)] }],
      z: [{ z: ["base", "raised", "sticky", "dropdown", "overlay", "modal", "popover", "toast"] }],
    },
  },
});

/** Merge class names, letting later Tailwind classes win over earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
