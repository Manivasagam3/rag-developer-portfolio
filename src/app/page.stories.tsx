import type { Meta, StoryObj } from "@storybook/react";
import HomePage from "./page";

const meta: Meta<typeof HomePage> = {
  title: "Top Level/Portfolio",
  component: HomePage,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof HomePage>;

export const FullPortfolio: Story = {};
