import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";
import { Icon } from "../../icons/Icon";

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
export function Breadcrumb(props: ComponentProps<"nav">) {
  return <nav data-slot="breadcrumb" aria-label="Breadcrumb" {...props} />;
}
export function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
  return <ol data-slot="breadcrumb-list" className={cn("flex flex-wrap items-center gap-1.5 type-body-small text-muted-foreground", className)} {...props} />;
}
export function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" className={cn("inline-flex items-center gap-1.5", className)} {...props} />;
}
/** Link to an ancestor page. Use `asChild` with your router's Link. */
export function BreadcrumbLink({ asChild, className, ...props }: ComponentProps<"a"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a";
  return <Comp data-slot="breadcrumb-link" className={cn("rounded-sm transition-colors hover:text-foreground", focusRing, className)} {...props} />;
}
/** The current page (not a link). */
export function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="breadcrumb-page" role="link" aria-disabled="true" aria-current="page" className={cn("text-foreground", className)} {...props} />;
}
export function BreadcrumbSeparator({ children, className, ...props }: ComponentProps<"li">) {
  return (
    <li data-slot="breadcrumb-separator" role="presentation" aria-hidden="true" className={cn("[&>svg]:size-icon-xs", className)} {...props}>
      {children ?? <Icon name="caret-right" size="xs" />}
    </li>
  );
}
export function BreadcrumbEllipsis({ className, ...props }: ComponentProps<"span">) {
  return (
    <span data-slot="breadcrumb-ellipsis" role="presentation" aria-hidden="true" className={cn("flex size-6 items-center justify-center", className)} {...props}>
      <Icon name="dots-three" />
      <span className="sr-only">More</span>
    </span>
  );
}
