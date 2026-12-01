import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";
import { Icon } from "../../icons/Icon";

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
export function Pagination({ className, ...props }: ComponentProps<"nav">) {
  return <nav data-slot="pagination" aria-label="Pagination" className={cn("flex w-full justify-center", className)} {...props} />;
}
export function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
  return <ul data-slot="pagination-content" className={cn("flex items-center gap-1", className)} {...props} />;
}
export function PaginationItem(props: ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

export interface PaginationLinkProps extends ComponentProps<"a"> {
  /** The current page (Figma State=Active). */
  isActive?: boolean;
}

const linkBase = [
  "inline-flex h-control-md min-h-control-md items-center justify-center gap-1 rounded-md type-label-medium text-foreground transition-colors",
  "hover:bg-accent hover:text-accent-foreground",
  focusRing,
  "aria-disabled:pointer-events-none aria-disabled:opacity-50",
].join(" ");

export function PaginationLink({ className, isActive, ...props }: PaginationLinkProps) {
  return (
    <a
      data-slot="pagination-link"
      aria-current={isActive ? "page" : undefined}
      className={cn(linkBase, "min-w-control-md px-1", isActive && "border border-input type-label-semibold", className)}
      {...props}
    />
  );
}
export function PaginationPrevious({ className, children = "Previous", ...props }: ComponentProps<"a">) {
  return (
    <a data-slot="pagination-previous" aria-label="Go to previous page" className={cn(linkBase, "px-2", className)} {...props}>
      <Icon name="caret-left" />
      <span>{children}</span>
    </a>
  );
}
export function PaginationNext({ className, children = "Next", ...props }: ComponentProps<"a">) {
  return (
    <a data-slot="pagination-next" aria-label="Go to next page" className={cn(linkBase, "px-2", className)} {...props}>
      <span>{children}</span>
      <Icon name="caret-right" />
    </a>
  );
}
export function PaginationEllipsis({ className, ...props }: ComponentProps<"span">) {
  return (
    <span data-slot="pagination-ellipsis" aria-hidden="true" className={cn("flex size-control-md items-center justify-center text-foreground", className)} {...props}>
      <Icon name="dots-three" />
      <span className="sr-only">More pages</span>
    </span>
  );
}
