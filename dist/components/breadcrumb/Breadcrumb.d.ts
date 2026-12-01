import { ComponentProps } from 'react';
/**
 * Shows where the page sits in the hierarchy, with links up (Figma: Molecules/Breadcrumb).
 * Ancestors in Body/Small muted; current page in foreground. Separator: caret-right 12px.
 *
 * @example
 * <Breadcrumb>
 *   <BreadcrumbList>
 *     <BreadcrumbItem><BreadcrumbLink href="/inventory">Inventory</BreadcrumbLink></BreadcrumbItem>
 *     <BreadcrumbSeparator />
 *     <BreadcrumbItem><BreadcrumbPage>Iced Milk Tea</BreadcrumbPage></BreadcrumbItem>
 *   </BreadcrumbList>
 * </Breadcrumb>
 */
export declare function Breadcrumb(props: ComponentProps<"nav">): import('react').JSX.Element;
export declare function BreadcrumbList({ className, ...props }: ComponentProps<"ol">): import('react').JSX.Element;
export declare function BreadcrumbItem({ className, ...props }: ComponentProps<"li">): import('react').JSX.Element;
/** Link to an ancestor page. Use `asChild` with your router's Link. */
export declare function BreadcrumbLink({ asChild, className, ...props }: ComponentProps<"a"> & {
    asChild?: boolean;
}): import('react').JSX.Element;
/** The current page (not a link). */
export declare function BreadcrumbPage({ className, ...props }: ComponentProps<"span">): import('react').JSX.Element;
export declare function BreadcrumbSeparator({ children, className, ...props }: ComponentProps<"li">): import('react').JSX.Element;
export declare function BreadcrumbEllipsis({ className, ...props }: ComponentProps<"span">): import('react').JSX.Element;
