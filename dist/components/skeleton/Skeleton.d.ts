import { ComponentProps } from 'react';
export interface SkeletonProps extends ComponentProps<"div"> {
    /**
     * Preset shape from Figma `Shape`: `line` (16px tall), `line-short`, `circle` (40px), `rectangle`.
     * Size it with width/height utilities to match the content that is loading.
     * @default "line"
     */
    shape?: "line" | "line-short" | "circle" | "rectangle";
}
/**
 * Grey placeholder shape while content loads (Figma: Atoms/Skeleton). Match the layout of what's
 * loading. Not for actions in progress (Spinner). Hidden from screen readers; announce loading
 * on the container instead (`aria-busy`).
 *
 * @example
 * <div aria-busy className="flex gap-3"><Skeleton shape="circle" /><Skeleton className="w-50" /></div>
 */
export declare function Skeleton({ shape, className, ...props }: SkeletonProps): import('react').JSX.Element;
