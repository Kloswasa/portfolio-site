import preview from "../../../.storybook/preview";
import { COLOPHON_BRIEF, COLOPHON_BRIEF_BLOCK } from "@/src/lib/colophon";

import { ColophonBrief } from "./ColophonBrief";

const meta = preview.meta({
  title: "About/ColophonBrief",
  component: ColophonBrief,
  parameters: { layout: "fullscreen" },
  args: {
    block: COLOPHON_BRIEF_BLOCK,
    brief: COLOPHON_BRIEF,
  },
});

export const Default = meta.story({});
