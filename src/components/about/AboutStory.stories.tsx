import preview from "../../../.storybook/preview";
import { ABOUT_STORY, ABOUT_STORY_BLOCK } from "@/src/lib/about";

import { AboutStory } from "./AboutStory";

const meta = preview.meta({
  title: "About/AboutStory",
  component: AboutStory,
  parameters: { layout: "fullscreen" },
  args: {
    block: ABOUT_STORY_BLOCK,
    story: ABOUT_STORY,
  },
});

export const Default = meta.story({});
