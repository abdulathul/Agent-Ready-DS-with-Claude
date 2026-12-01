import { ComponentProps } from 'react';
/**
 * Moves between pages of a long list or table (Figma: Molecules/Pagination, links: Pagination Link).
 * Each link is control-md tall/wide; hover → `accent`; current page → `input` border + Label/Semibold.
 *
 * Figma → code: Link `Type=Number` → PaginationLink · `Previous`/`Next` → PaginationPrevious/Next ·
 * `Ellipsis` → PaginationEllipsis · `State=Active` → `isActive` · `State=Disabled` → `aria-disabled`.
 *
 * @example
 * <Pagination>
 *   <PaginationContent>
 *     <PaginationItem><PaginationPrevious href="?page=1" /></PaginationItem>
 *     <PaginationItem><PaginationLink href="?page=1">1</PaginationLink></PaginationItem>
 *     <PaginationItem><PaginationLink href="?page=2" isActive>2</PaginationLink></PaginationItem>
 *     <PaginationItem><PaginationEllipsis /></PaginationItem>
 *     <PaginationItem><PaginationNext href="?page=3" /></PaginationItem>
 *   </PaginationContent>
 * </Pagination>
 */
export declare function Pagination({ className, ...props }: ComponentProps<"nav">): import('react').JSX.Element;
export declare function PaginationContent({ className, ...props }: ComponentProps<"ul">): import('react').JSX.Element;
export declare function PaginationItem(props: ComponentProps<"li">): import('react').JSX.Element;
export interface PaginationLinkProps extends ComponentProps<"a"> {
    /** The current page (Figma State=Active). */
    isActive?: boolean;
}
export declare function PaginationLink({ className, isActive, ...props }: PaginationLinkProps): import('react').JSX.Element;
export declare function PaginationPrevious({ className, children, ...props }: ComponentProps<"a">): import('react').JSX.Element;
export declare function PaginationNext({ className, children, ...props }: ComponentProps<"a">): import('react').JSX.Element;
export declare function PaginationEllipsis({ className, ...props }: ComponentProps<"span">): import('react').JSX.Element;
