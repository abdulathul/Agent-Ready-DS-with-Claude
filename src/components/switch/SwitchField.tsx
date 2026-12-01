import { useId, type ReactNode } from "react";
import { cn } from "../../lib/utils";
import { Switch, type SwitchProps } from "./Switch";

export interface SwitchFieldProps extends Omit<SwitchProps, "children" | "title"> {
  /** Setting name. Figma: `Title`. */
  title: ReactNode;
  /** Extra detail under the title. Figma: `Description`. */
  description?: ReactNode;
}

/**
 * Switch with title and description, for settings rows (Figma: Molecules/Switch Field).
 * The whole row is labelled for screen readers.
 *
 * @example <SwitchField title="Redeem loyalty points" description="120 points available" />
 */
export function SwitchField({ title, description, className, id, ...props }: SwitchFieldProps) {
  const auto = useId();
  const switchId = id ?? auto;
  return (
    <div data-slot="switch-field" className={cn("flex items-center gap-3 rounded-lg border border-border p-3", className)}>
      <label htmlFor={switchId} className="flex flex-1 flex-col gap-0.5">
        <span className="type-label-medium text-foreground">{title}</span>
        {description ? <span className="type-caption-regular text-muted-foreground">{description}</span> : null}
      </label>
      <Switch id={switchId} {...props} />
    </div>
  );
}
