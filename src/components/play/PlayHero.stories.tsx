import preview from "../../../.storybook/preview";
import { PLAY_HERO_META } from "@/src/lib/play";

import { PlayHero } from "./PlayHero";

const meta = preview.meta({
  title: "Play/PlayHero",
  component: PlayHero,
  parameters: { layout: "fullscreen" },
  args: { meta: PLAY_HERO_META },
});

export const Default = meta.story({});
