import preview from "../../../.storybook/preview";

import { HomeFeaturedSection } from "./HomeFeaturedSection";

const meta = preview.meta({
  title: "Home/HomeFeaturedSection",
  component: HomeFeaturedSection,
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({});
