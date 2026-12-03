import type { Meta, StoryObj } from "@storybook/react";
import { ProjectsSection } from "./ProjectsSection";

const meta: Meta<typeof ProjectsSection> = {
  title: "Top Level/Sections/ProjectsSection",
  component: ProjectsSection,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof ProjectsSection>;

export const Default: Story = {};
