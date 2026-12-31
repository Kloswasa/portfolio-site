import preview from "../../../.storybook/preview";

import { ThemeToggle } from "./ThemeToggle";

const meta = preview.meta({
  title: "Chrome/ThemeToggle",
  component: ThemeToggle,
});

export const Default = meta.story({});

export const Inverse = meta.story({
  args: { tone: "inverse" },
});
