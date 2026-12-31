import preview from "../../../.storybook/preview";
import {
  PLAY_END_COPY,
  PLAY_FILTER_OPTIONS,
  PLAY_HERO_META,
  PLAY_MEDIUM_SECTIONS,
  PLAY_WORKS,
} from "@/src/lib/play";

import { PlayView } from "./PlayView";

const meta = preview.meta({
  title: "Play/PlayView",
  component: PlayView,
  parameters: { layout: "fullscreen" },
  args: {
    works: PLAY_WORKS,
    filterOptions: PLAY_FILTER_OPTIONS,
    heroMeta: PLAY_HERO_META,
    mediumSections: PLAY_MEDIUM_SECTIONS,
    endCopy: PLAY_END_COPY,
  },
});

export const Default = meta.story({});
