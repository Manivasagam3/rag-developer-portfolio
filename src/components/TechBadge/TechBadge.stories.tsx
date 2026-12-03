import type { Meta, StoryObj } from "@storybook/react";
import { TechBadge } from "./TechBadge";

const meta: Meta<typeof TechBadge> = {
  title: "Base/TechBadge",
  component: TechBadge,
  tags: ["autodocs"],
  argTypes: {
    tone: {
      control: "select",
      options: ["default", "accent", "teal"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof TechBadge>;

export const Default: Story = {
  args: { label: "TypeScript", tone: "default" },
};

export const SkyAccent: Story = {
  args: { label: "Next.js App Router", tone: "accent" },
};

export const TealAccent: Story = {
  args: { label: "Redis & WebSockets", tone: "teal" },
};
