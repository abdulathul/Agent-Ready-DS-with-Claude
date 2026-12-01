import { ReactElement, ReactNode } from 'react';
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
export declare function Field({ label, hint, error, disabled, required, children, className }: FieldProps): import('react').JSX.Element;
