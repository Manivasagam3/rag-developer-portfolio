import type { Meta, StoryObj } from "@storybook/react";
import { ExperienceSection } from "./ExperienceSection";

const meta: Meta<typeof ExperienceSection> = {
  title: "Top Level/Sections/ExperienceSection",
  component: ExperienceSection,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof ExperienceSection>;

export const Default: Story = {};
