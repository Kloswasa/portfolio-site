import preview from "../../../.storybook/preview";

import { HomeAboutSection } from "./HomeAboutSection";

const meta = preview.meta({
  title: "Home/HomeAboutSection",
  component: HomeAboutSection,
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({});
