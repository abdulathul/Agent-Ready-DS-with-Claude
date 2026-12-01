import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export interface SkeletonProps extends ComponentProps<"div"> {
  /**
   * Preset shape from Figma `Shape`: `line` (16px tall), `line-short`, `circle` (40px), `rectangle`.
   * Size it with width/height utilities to match the content that is loading.
   * @default "line"
   */
  shape?: "line" | "line-short" | "circle" | "rectangle";
}

const shapes = {
  line: "h-4 w-full rounded-sm",
  "line-short": "h-4 w-30 rounded-sm",
  circle: "size-10 rounded-full",
  rectangle: "h-25 w-full rounded-md",
} as const;

/**
 * Grey placeholder shape while content loads (Figma: Atoms/Skeleton). Match the layout of what's
 * loading. Not for actions in progress (Spinner). Hidden from screen readers; announce loading
 * on the container instead (`aria-busy`).
 *
 * @example
 * <div aria-busy className="flex gap-3"><Skeleton shape="circle" /><Skeleton className="w-50" /></div>
 */
export function Skeleton({ shape = "line", className, ...props }: SkeletonProps) {
  return <div data-slot="skeleton" aria-hidden="true" className={cn("animate-pulse bg-muted", shapes[shape], className)} {...props} />;
}
