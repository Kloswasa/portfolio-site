import preview from "../../../.storybook/preview";

import { CopyButton } from "./CopyButton";

const meta = preview.meta({
  title: "UI/CopyButton",
  component: CopyButton,
  args: {
    text: "npm run storybook",
  },
});

export const Default = meta.story({});
