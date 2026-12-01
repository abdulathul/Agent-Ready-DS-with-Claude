import { Toaster as Sonner, toast, type ToasterProps } from "sonner";
import { Icon } from "../../icons/Icon";
import { cn } from "../../lib/utils";
import { useOptionalTheme } from "../../theme/ThemeProvider";

/**
 * Place once at the app root (next to ThemeProvider). Then call `toast.success()`,
 * `toast.error()` or `toast.info()` anywhere (Figma: Molecules/Toast).
 *
 * Temporary message after an action ("Saved"); disappears on its own and may offer one action.
 * Not for errors the user must fix (Alert or Field error).
 *
 * Figma → code: `Variant=Success` → `toast.success`, `Destructive` → `toast.error`,
 * `Info` → `toast.info` · `Message` → first argument · `Show action` + `Action label` → `action`.
 *
 * @example
 * <Toaster />
 * toast.success("Order complete", { action: { label: "Undo", onClick: undo } });
 */
export function Toaster({ toastOptions, style, ...props }: ToasterProps) {
  const theme = useOptionalTheme();
  return (
    <Sonner
      theme={theme?.resolvedTheme ?? "dark"}
      gap={8}
      style={{ "--width": "22.5rem", ...style } as React.CSSProperties} /* Figma Toast width: 360px */
      icons={{
        success: <Icon name="check-circle" className="text-success" />,
        error: <Icon name="warning-circle" className="text-destructive" />,
        info: <Icon name="info" className="text-info" />,
        warning: <Icon name="warning" className="text-warning" />,
      }}
      toastOptions={{
        ...toastOptions,
        unstyled: true,
        classNames: {
          toast: cn(
            "z-toast flex w-(--width) items-center gap-3 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-lg",
            toastOptions?.classNames?.toast,
          ),
          title: "type-body-small text-popover-foreground",
          description: "type-caption-regular text-muted-foreground",
          icon: "shrink-0 [&_svg]:size-icon-sm",
          content: "flex flex-1 flex-col gap-0.5",
          actionButton:
            "ml-auto shrink-0 cursor-pointer rounded-sm type-label-semibold text-link hover:underline focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-ring",
          cancelButton: "ml-auto shrink-0 cursor-pointer type-label-medium text-muted-foreground",
          closeButton: "text-muted-foreground",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  );
}

export { toast };
