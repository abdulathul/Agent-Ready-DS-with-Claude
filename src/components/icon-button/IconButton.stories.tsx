import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "../../icons";
import { IconButton } from "./IconButton";

const variants = ["default", "secondary", "outline", "ghost", "destructive"] as const;
const sizes = ["sm", "md", "lg"] as const;
const states = ["Default", "Hover", "Focus", "Disabled"] as const;

const meta = {
  title: "Atoms/Icon Button",
  component: IconButton,
  args: { icon: <Icon name="plus" />, "aria-label": "Add", variant: "default", size: "md" },
  argTypes: {
    variant: { control: "inline-radio", options: variants },
    size: { control: "inline-radio", options: sizes },
    icon: { control: false },
  },
  parameters: {
    design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=8-579" },
  },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function Matrix() {
  return (
    <div className="grid grid-cols-[auto_repeat(4,4rem)] items-center gap-x-4 gap-y-3 bg-background p-6 text-foreground [&_button]:transition-none">
      <span />
      {states.map((s) => (
        <span key={s} className="type-caption-default text-muted-foreground">{s}</span>
      ))}
      {variants.flatMap((variant) =>
        sizes.map((size) => (
          <div key={`${variant}-${size}`} className="contents">
            <span className="type-caption-regular text-muted-foreground">{variant} · {size}</span>
            {states.map((state) => (
              <div key={state} className={`state-${state.toLowerCase()}`}>
                <IconButton
                  variant={variant}
                  size={size}
                  disabled={state === "Disabled"}
                  icon={<Icon name="plus" size={size === "lg" ? "md" : "sm"} />}
                  aria-label="Add"
                />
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

export const LightAndDark: Story = {
  render: () => (
    <div className="flex flex-wrap">
      <div data-theme="light"><Matrix /></div>
      <div data-theme="dark"><Matrix /></div>
    </div>
  ),
  parameters: { ...forcedStates, layout: "fullscreen" },
};
