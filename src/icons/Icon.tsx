import type { ComponentProps } from "react";
import { cn } from "../lib/utils";
import { icons, type IconName } from "./registry";

const sizeClass = {
  xs: "size-icon-xs", // 12px
  sm: "size-icon-sm", // 16px
  md: "size-icon-md", // 20px
  lg: "size-icon-lg", // 24px
} as const;

export interface IconProps extends Omit<ComponentProps<"svg">, "ref" | "children"> {
  /** Icon name from the curated Gaga DS set (Figma: Atoms/Icon/<name>). */
  name: IconName;
  /** Size from the Figma icon tokens. Default `"sm"` (16px), the size used inside controls. */
  size?: keyof typeof sizeClass;
  /**
   * Accessible name. Leave empty for decorative icons next to text (they are hidden from
   * screen readers). Give a label when the icon is the only content.
   */
  label?: string;
}

/**
 * A Phosphor Regular icon from the curated Gaga DS set. Color follows the text color
 * (`currentColor`), so set it with text utilities such as `text-muted-foreground`.
 *
 * @example <Icon name="plus" />
 * @example <Icon name="trash" size="md" className="text-destructive" label="Delete" />
 */
export function Icon({ name, size = "sm", label, className, ...props }: IconProps) {
  const Svg = icons[name];
  return (
    <Svg
      weight="regular"
      className={cn("shrink-0", sizeClass[size], className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      focusable="false"
      {...props}
    />
  );
}
