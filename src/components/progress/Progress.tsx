import type { ComponentProps } from "react";
import { Progress as ProgressPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";

export interface ProgressProps extends ComponentProps<typeof ProgressPrimitive.Root> {
  /** Percent complete, 0–100. Figma `Value`. At 100 the bar turns success green. */
  value: number;
}

/**
 * Bar showing how far a task is, when the percentage is known (Figma: Atoms/Progress).
 * Not for unknown durations (Spinner). Give it an accessible name (`aria-label`).
 *
 * @example <Progress value={60} aria-label="Upload progress" />
 */
export function Progress({ value, className, ...props }: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={clamped}
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-muted", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn("h-full rounded-full transition-[width]", clamped >= 100 ? "bg-success" : "bg-primary")}
        style={{ width: `${clamped}%` }}
      />
    </ProgressPrimitive.Root>
  );
}
