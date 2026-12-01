import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

const sizes = { sm: "size-icon-sm", md: "size-icon-md", lg: "size-icon-lg" } as const;

export interface SpinnerProps extends Omit<ComponentProps<"svg">, "children"> {
  /** Figma `Size`: sm 16px, md 20px, lg 24px. @default "md" */
  size?: keyof typeof sizes;
  /** Text read by screen readers. @default "Loading" */
  label?: string;
}

/**
 * Loading indicator for an action in progress (Figma: Atoms/Spinner). Uses the current text
 * color. For content placeholders use Skeleton; for known progress use Progress.
 *
 * @example <Button disabled leadingIcon={<Spinner size="sm" />}>Saving</Button>
 */
export function Spinner({ size = "md", label = "Loading", className, ...props }: SpinnerProps) {
  // A 3/4 ring, ring thickness 11% of the size (matches the Figma arc).
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label={label}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("shrink-0 animate-spin", sizes[size], className)}
      {...props}
    >
      <circle cx="12" cy="12" r="10.68" stroke="currentColor" strokeWidth="2.64" strokeDasharray="50.33 67.1" />
    </svg>
  );
}
