import { useId, useState } from "react";
import {
  Avatar,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  RadioGroup,
  RadioGroupItem,
  cn,
  useTheme,
} from "@betterone/ui";
import { Icon } from "@betterone/ui/icons";
import { FeedbackDialog, defaultFeedbackSender } from "../../../../shared/feedback";

export type Language = "en" | "my";

/**
 * Register top bar (Figma: Organisms/POS Topbar): store + counter, shift status, language,
 * recent orders, more menu and the cashier.
 */
export function PosTopbar({
  counter,
  shiftSince,
  language,
  onLanguageChange,
  onRecentOrders,
  recentCount,
}: {
  counter: string;
  shiftSince: string;
  language: Language;
  onLanguageChange: (l: Language) => void;
  onRecentOrders: () => void;
  recentCount: number;
}) {
  const id = useId();
  const { resolvedTheme, setTheme } = useTheme();
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [sendFeedback] = useState(defaultFeedbackSender);
  const nextTheme = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <header className="flex shrink-0 flex-wrap items-center gap-3 border-b border-border bg-background px-4 py-3">
      <a href="/" aria-label="Back to Dashboard" className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring">
        <Icon name="storefront" size="md" />
      </a>
      <div className="flex min-w-0 flex-col">
        <h1 className="truncate type-label-semibold text-foreground">Shwe Retail · {counter}</h1>
        <p className="flex items-center gap-1.5 type-caption-regular text-muted-foreground">
          <span aria-hidden="true" className="size-2 rounded-full bg-success" />
          Shift open since {shiftSince}
        </p>
      </div>
      <div className="flex-1" />

      <RadioGroup
        value={language}
        onValueChange={(v) => onLanguageChange(v as Language)}
        aria-label="Item name language"
        className="flex gap-0.5 rounded-lg bg-muted p-1"
      >
        {(["en", "my"] as const).map((l) => (
          <label
            key={l}
            htmlFor={`${id}-${l}`}
            className={cn(
              "grid min-h-8 cursor-pointer place-items-center rounded-md px-3 type-label-medium text-muted-foreground transition-colors",
              "has-[[data-state=checked]]:bg-background has-[[data-state=checked]]:text-foreground has-[[data-state=checked]]:shadow-sm",
              "has-focus-visible:outline-2 has-focus-visible:outline-ring",
            )}
          >
            <RadioGroupItem id={`${id}-${l}`} value={l} className="sr-only" />
            {l.toUpperCase()}
            <span className="sr-only">{l === "en" ? " English" : " Burmese"}</span>
          </label>
        ))}
      </RadioGroup>

      <Button variant="outline" size="sm" leadingIcon={<Icon name="clock-counter-clockwise" />} onClick={onRecentOrders}>
        Recent orders{recentCount ? ` (${recentCount})` : ""}
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <IconButton variant="ghost" icon={<Icon name="dots-three" />} aria-label="More" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-48">
          <DropdownMenuItem icon={<Icon name="squares-four" />} onSelect={() => window.location.assign("/")}>
            Back to Dashboard
          </DropdownMenuItem>
          <DropdownMenuItem icon={<Icon name={nextTheme === "light" ? "sun" : "moon"} />} onSelect={() => setTheme(nextTheme)}>
            {nextTheme === "light" ? "Light theme" : "Dark theme"}
          </DropdownMenuItem>
          {sendFeedback ? (
            <DropdownMenuItem icon={<Icon name="envelope-simple" />} onSelect={() => setFeedbackOpen(true)}>
              Send feedback
            </DropdownMenuItem>
          ) : null}
          <DropdownMenuSeparator />
          <DropdownMenuItem icon={<Icon name="sign-out" />}>Close shift</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Avatar alt="Su Myat, cashier" initials="SM" />
      {sendFeedback ? <FeedbackDialog open={feedbackOpen} onOpenChange={setFeedbackOpen} app="inventory-pos" send={sendFeedback} /> : null}
    </header>
  );
}
