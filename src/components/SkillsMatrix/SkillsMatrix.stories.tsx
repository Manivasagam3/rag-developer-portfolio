import type { Meta, StoryObj } from "@storybook/react";
import { SkillsMatrix } from "./SkillsMatrix";

const meta: Meta<typeof SkillsMatrix> = {
  title: "Top Level/Sections/SkillsMatrix",
  component: SkillsMatrix,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof SkillsMatrix>;

export const Default: Story = {};
