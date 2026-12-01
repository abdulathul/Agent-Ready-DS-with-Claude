import { Children, cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from "react";
import { cn } from "../../lib/utils";
import { Label } from "../label/Label";

export interface FieldProps {
  /** Label shown above the control. Figma: the Label inside Field. */
  label: ReactNode;
  /** Helper text under the control. Figma: `Hint` (State=Default). */
  hint?: ReactNode;
  /** Error message. When set, the control is marked invalid and the hint is replaced. Figma: `State=Error`. */
  error?: ReactNode;
  /** Disables the control and dims the field. Figma: `State=Disabled`. */
  disabled?: boolean;
  /** Marks the control as required (adds `required` and a visual asterisk). */
  required?: boolean;
  /** Exactly one control: Input, Textarea, SelectTrigger's Select, Checkbox… */
  children: ReactElement<Record<string, unknown>>;
  className?: string;
}

/**
 * Label + control + helper/error text, laid out together (Figma: Molecules/Field).
 * Use around every form control: it connects the label (`htmlFor`), the hint (`aria-describedby`)
 * and the error state (`aria-invalid`) automatically. Don't place bare inputs without a Field or Label.
 *
 * @example
 * <Field label="Email" hint="We never share it." error={errors.email}>
 *   <Input type="email" />
 * </Field>
 */
export function Field({ label, hint, error, disabled, required, children, className }: FieldProps) {
  const id = useId();
  const controlId = `${id}-control`;
  const messageId = `${id}-message`;
  const message = error ?? hint;
  const child = Children.only(children);
  const childProps = child.props as Record<string, unknown>;
  const control = isValidElement(child)
    ? cloneElement(child, {
        id: (childProps.id as string | undefined) ?? controlId,
        "aria-describedby": message ? messageId : undefined,
        "aria-invalid": error ? true : childProps["aria-invalid"],
        disabled: disabled ?? childProps.disabled,
        required: required ?? childProps.required,
      })
    : child;

  return (
    <div
      data-slot="field"
      data-invalid={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn("flex flex-col gap-2", className)}
    >
      <Label htmlFor={(childProps.id as string | undefined) ?? controlId}>
        {label}
        {required ? <span aria-hidden="true" className="text-destructive">*</span> : null}
      </Label>
      {control}
      {message ? (
        <p
          id={messageId}
          role={error ? "alert" : undefined}
          className={cn("type-caption-regular", error ? "text-destructive" : "text-muted-foreground")}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
