import { ComponentProps } from 'react';
declare const sizes: {
    readonly sm: "size-icon-sm";
    readonly md: "size-icon-md";
    readonly lg: "size-icon-lg";
};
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
export declare function Spinner({ size, label, className, ...props }: SpinnerProps): import('react').JSX.Element;
export {};
