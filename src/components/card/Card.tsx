import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

/**
 * Container that groups related content and actions (Figma: Molecules/Card):
 * card fill, border, radius xl, Shadow/sm, 24px padding, 24px between sections.
 * Use for dashboard panels, settings sections, list items with actions.
 *
 * Figma → code: `Title` → CardTitle · `Description` → CardDescription · `Show footer` → CardFooter.
 *
 * @example
 * <Card>
 *   <CardHeader><CardTitle>Card title</CardTitle><CardDescription>Card description goes here.</CardDescription></CardHeader>
 *   <CardContent>…</CardContent>
 *   <CardFooter><Button variant="outline">Cancel</Button><Button>Save</Button></CardFooter>
 * </Card>
 */
export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn("flex flex-col gap-6 rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm", className)}
      {...props}
    />
  );
}
export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("flex flex-col gap-1.5", className)} {...props} />;
}
export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 data-slot="card-title" className={cn("type-heading-h4 text-card-foreground", className)} {...props} />;
}
export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("type-body-small text-muted-foreground", className)} {...props} />;
}
export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("flex flex-col gap-2 type-body-small", className)} {...props} />;
}
export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-footer" className={cn("flex items-center justify-end gap-2", className)} {...props} />;
}
