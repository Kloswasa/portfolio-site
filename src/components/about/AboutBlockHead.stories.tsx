import preview from "../../../.storybook/preview";
import { ABOUT_STORY_BLOCK } from "@/src/lib/about";

import { AboutBlockHead } from "./AboutBlockHead";

const meta = preview.meta({
  title: "About/AboutBlockHead",
  component: AboutBlockHead,
  args: { block: ABOUT_STORY_BLOCK },
});

export const Default = meta.story({});
