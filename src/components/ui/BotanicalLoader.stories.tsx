import preview from "../../../.storybook/preview";

import { BotanicalLoader } from "./BotanicalLoader";

const meta = preview.meta({
  title: "UI/BotanicalLoader",
  component: BotanicalLoader,
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({});
