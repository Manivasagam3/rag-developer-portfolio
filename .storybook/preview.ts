import type { Preview } from "@storybook/react";
import "../src/app/globals.css";

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: ["Base", "Shared", "Top Level"],
      },
    },
    backgrounds: {
      default: "alabaster",
      values: [
        { name: "alabaster", value: "#FAF9F6" },
        { name: "white", value: "#FFFFFF" },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
