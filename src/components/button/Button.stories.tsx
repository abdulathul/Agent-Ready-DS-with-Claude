import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "../../icons";
import { Button } from "./Button";

const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const sizes = ["sm", "md", "lg"] as const;
const states = ["Default", "Hover", "Focus", "Disabled"] as const;

const meta = {
  title: "Atoms/Button",
  component: Button,
  args: { children: "Button", variant: "default", size: "md" },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    size: { control: "inline-radio", options: sizes },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
  },
  parameters: {
    design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=8-434" },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithIcons: Story = {
  args: { leadingIcon: <Icon name="plus" />, trailingIcon: <Icon name="caret-down" />, children: "Add item" },
};

export const AsLink: Story = {
  render: (args) => (
    <Button {...args} asChild variant="link">
      <a href="#orders">View orders</a>
    </Button>
  ),
};

/** Same grid as the Figma page: Variant × Size rows, State columns. Hover/Focus are forced. */
function Matrix() {
  return (
    <div className="grid grid-cols-[auto_repeat(4,minmax(7rem,auto))] items-center gap-x-6 gap-y-3 bg-background p-6 text-foreground [&_button]:transition-none">
      <span />
      {states.map((s) => (
        <span key={s} className="type-caption-default text-muted-foreground">
          {s}
        </span>
      ))}
      {variants.flatMap((variant) =>
        sizes.map((size) => (
          <div key={`${variant}-${size}`} className="contents">
            <span className="type-caption-regular text-muted-foreground">
              {variant} · {size}
            </span>
            {states.map((state) => (
              <div key={state} className={`state-${state.toLowerCase()}`}>
                <Button variant={variant} size={size} disabled={state === "Disabled"}>
                  Button
                </Button>
              </div>
            ))}
          </div>
        )),
      )}
    </div>
  );
}

const forcedStates = { pseudo: { hover: [".state-hover button"], focusVisible: [".state-focus button"] } };

export const AllVariants: Story = { render: () => <Matrix />, parameters: { ...forcedStates, layout: "fullscreen" } };

/** Light and dark next to each other, for comparing with Figma. */
export const LightAndDark: Story = {
  render: () => (
    <div className="flex flex-wrap">
      <div data-theme="light"><Matrix /></div>
      <div data-theme="dark"><Matrix /></div>
    </div>
  ),
  parameters: { ...forcedStates, layout: "fullscreen" },
};
