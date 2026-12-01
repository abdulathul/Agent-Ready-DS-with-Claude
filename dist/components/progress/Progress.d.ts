import { ComponentProps } from 'react';
import { Progress as ProgressPrimitive } from 'radix-ui';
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
export declare function Progress({ value, className, ...props }: ProgressProps): import('react').JSX.Element;
