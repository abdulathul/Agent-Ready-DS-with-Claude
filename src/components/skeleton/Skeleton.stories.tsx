import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeCompare } from "../../stories/ThemeCompare";
import { Spinner } from "../spinner/Spinner";
import { Progress } from "../progress/Progress";
import { Skeleton } from "./Skeleton";

const meta = {
  title: "Atoms/Skeleton, Spinner & Progress",
  component: Skeleton,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=15-59" } },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { shape: "line", className: "w-50" } };

const All = () => (
  <div className="flex w-90 flex-col gap-6">
    <div className="flex flex-col gap-2">
      <Skeleton className="w-50" /><Skeleton shape="line-short" /><Skeleton shape="circle" /><Skeleton shape="rectangle" className="w-50" />
    </div>
    <div aria-busy className="flex items-center gap-3 px-4 py-3">
      <Skeleton shape="circle" /><div className="flex flex-col gap-2"><Skeleton className="w-50" /><Skeleton shape="line-short" /></div>
    </div>
    <div className="flex items-center gap-4"><Spinner size="sm" /><Spinner /><Spinner size="lg" /></div>
    <div className="flex w-60 flex-col gap-3">
      <Progress value={25} aria-label="25%" /><Progress value={60} aria-label="60%" /><Progress value={100} aria-label="Done" />
    </div>
  </div>
);
export const AllVariants: Story = { render: () => <All /> };
export const LightAndDark: Story = { render: () => <ThemeCompare><All /></ThemeCompare>, parameters: { layout: "fullscreen" } };
