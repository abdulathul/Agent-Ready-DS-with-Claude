// Public API of @betterone/ui. Every component is exported from here.
// Icons live in "@betterone/ui/icons".
export { cn } from "./lib/utils";
export { ThemeProvider, useTheme, type Theme, type ResolvedTheme, type ThemeProviderProps } from "./theme/ThemeProvider";

export { Button, buttonVariants, type ButtonProps } from "./components/button";
export { IconButton, type IconButtonProps } from "./components/icon-button";

// Form basics
export { Label, type LabelProps } from "./components/label";
export { Input, type InputProps } from "./components/input";
export { Textarea, type TextareaProps } from "./components/textarea";
export { Field, type FieldProps } from "./components/field";
export { Checkbox, type CheckboxProps } from "./components/checkbox";
export { Switch, SwitchField, type SwitchProps, type SwitchFieldProps } from "./components/switch";
export { RadioGroup, RadioGroupItem, type RadioGroupProps, type RadioGroupItemProps } from "./components/radio-group";
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./components/select";
export { Badge, badgeVariants, type BadgeProps } from "./components/badge";

// Feedback
export { Alert, type AlertProps } from "./components/alert";
export { Toaster, toast } from "./components/toast";
export { Skeleton, type SkeletonProps } from "./components/skeleton";
export { Spinner, type SpinnerProps } from "./components/spinner";
export { Progress, type ProgressProps } from "./components/progress";
export { Tooltip, TooltipProvider, type TooltipProps } from "./components/tooltip";

// Overlays & menus
export * from "./components/dialog";
export * from "./components/alert-dialog";
export * from "./components/sheet";
export * from "./components/popover";
export * from "./components/dropdown-menu";
export * from "./components/command";

// Layout & navigation
export * from "./components/card";
export * from "./components/tabs";
export * from "./components/table";
export * from "./components/accordion";
export * from "./components/breadcrumb";
export * from "./components/pagination";
export * from "./components/sidebar";
export * from "./components/avatar";
export * from "./components/separator";
