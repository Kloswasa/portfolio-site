import preview from "../../../.storybook/preview";

import { HomePageContent } from "./HomePageContent";

const meta = preview.meta({
  title: "Home/HomePageContent",
  component: HomePageContent,
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({});
