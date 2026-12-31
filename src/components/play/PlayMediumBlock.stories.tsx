import preview from "../../../.storybook/preview";
import { PLAY_MEDIUM_SECTIONS, PLAY_WORKS } from "@/src/lib/play";

import { PlayMediumBlock } from "./PlayMediumBlock";

const section = PLAY_MEDIUM_SECTIONS[0]!;

const meta = preview.meta({
  title: "Play/PlayMediumBlock",
  component: PlayMediumBlock,
  parameters: { layout: "fullscreen" },
  args: {
    section,
    works: PLAY_WORKS.filter((work) => work.medium === section.medium),
    hidden: false,
    motionPaused: true,
    onOpen: () => {},
  },
});

export const Default = meta.story({});
