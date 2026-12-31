import preview from "../../../.storybook/preview";
import {
  ABOUT_EDUCATION,
  ABOUT_EDUCATION_BLOCK,
  ABOUT_END_COPY,
  ABOUT_HERO_META,
  ABOUT_INSTRUMENTS,
  ABOUT_INSTRUMENTS_BLOCK,
  ABOUT_QUOTE,
  ABOUT_STORY,
  ABOUT_STORY_BLOCK,
  ABOUT_TIMELINE,
  ABOUT_TIMELINE_ACTION,
  ABOUT_TIMELINE_BLOCK,
} from "@/src/lib/about";

import { AboutView } from "./AboutView";

const meta = preview.meta({
  title: "About/AboutView",
  component: AboutView,
  parameters: { layout: "fullscreen" },
  args: {
    heroMeta: ABOUT_HERO_META,
    storyBlock: ABOUT_STORY_BLOCK,
    story: ABOUT_STORY,
    timelineBlock: ABOUT_TIMELINE_BLOCK,
    timeline: ABOUT_TIMELINE,
    timelineAction: ABOUT_TIMELINE_ACTION,
    educationBlock: ABOUT_EDUCATION_BLOCK,
    education: ABOUT_EDUCATION,
    instrumentsBlock: ABOUT_INSTRUMENTS_BLOCK,
    instruments: ABOUT_INSTRUMENTS,
    quote: ABOUT_QUOTE,
    endCopy: ABOUT_END_COPY,
  },
});

export const Default = meta.story({});
