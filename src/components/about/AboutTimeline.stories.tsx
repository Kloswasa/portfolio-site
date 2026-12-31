import preview from "../../../.storybook/preview";
import {
  ABOUT_TIMELINE,
  ABOUT_TIMELINE_ACTION,
  ABOUT_TIMELINE_BLOCK,
} from "@/src/lib/about";

import { AboutTimeline } from "./AboutTimeline";

const meta = preview.meta({
  title: "About/AboutTimeline",
  component: AboutTimeline,
  parameters: { layout: "fullscreen" },
  args: {
    block: ABOUT_TIMELINE_BLOCK,
    entries: ABOUT_TIMELINE,
    action: ABOUT_TIMELINE_ACTION,
  },
});

export const Default = meta.story({});
