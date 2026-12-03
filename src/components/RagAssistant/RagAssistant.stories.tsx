import type { Meta, StoryObj } from "@storybook/react";
import { RagAssistant } from "./RagAssistant";

const meta: Meta<typeof RagAssistant> = {
  title: "Top Level/Sections/RagAssistant",
  component: RagAssistant,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof RagAssistant>;

export const Default: Story = {};
