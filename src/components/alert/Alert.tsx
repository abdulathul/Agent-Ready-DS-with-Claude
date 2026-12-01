import type { ComponentProps, ReactNode } from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/registry";

const alertVariants = cva("flex w-full items-start gap-3 rounded-lg border px-4 py-3 [&>svg]:size-icon-md", {
  variants: {
    variant: {
      default: "border-border bg-background text-foreground",
      destructive: "border-destructive bg-destructive-muted text-destructive",
      success: "border-success bg-success-muted text-success",
      warning: "border-warning bg-warning-muted text-warning-muted-foreground",
      info: "border-info bg-info-muted text-info",
    },
  },
  defaultVariants: { variant: "default" },
});

const defaultIcon: Record<NonNullable<AlertProps["variant"]>, IconName> = {
  default: "info",
  destructive: "warning-circle",
  success: "check-circle",
  warning: "warning",
  info: "info",
};

export interface AlertProps extends Omit<ComponentProps<"div">, "title"> {
  /** Meaning. Figma `Variant`. @default "default" */
  variant?: "default" | "destructive" | "success" | "warning" | "info";
  /** Bold first line. Figma `Title`. */
  title?: ReactNode;
  /** Body text. Figma `Description`. Or pass children. */
  description?: ReactNode;
  /** Replace the variant's icon, or `null` for none. */
  icon?: ReactNode | null;
}

/**
 * Inline message about a condition on the page (Figma: Molecules/Alert): info, success,
 * warning, destructive. Stays until the condition changes. Not for transient confirmations (toast).
 * Destructive and warning alerts are announced to screen readers (`role="alert"`).
 *
 * @example <Alert variant="warning" title="Low stock" description="Only 3 items left." />
 */
export function Alert({ variant = "default", title, description, icon, className, children, ...props }: AlertProps) {
  const urgent = variant === "destructive" || variant === "warning";
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role={urgent ? "alert" : "status"}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      {icon === undefined ? <Icon name={defaultIcon[variant]} size="md" /> : icon}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {title ? <p className="type-label-semibold">{title}</p> : null}
        {description ? <div className="type-body-small">{description}</div> : null}
        {children}
      </div>
    </div>
  );
}
