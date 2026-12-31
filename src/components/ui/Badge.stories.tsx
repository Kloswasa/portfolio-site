import preview from "../../../.storybook/preview";

import { Badge } from "./Badge";

const meta = preview.meta({
  title: "UI/Badge",
  component: Badge,
  args: {
    children: "Product",
    tone: "primary",
  },
  argTypes: {
    tone: {
      control: "select",
      options: ["primary", "secondary", "tertiary"],
    },
  },
});

export const Primary = meta.story({ args: { children: "Button" } });

export const Secondary = meta.story({
  args: { tone: "secondary" },
});

export const Tertiary = meta.story({
  args: { tone: "tertiary" },
});
