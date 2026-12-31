import preview from "../../../.storybook/preview";
import { COLOPHON_IDEAS, COLOPHON_IDEAS_BLOCK } from "@/src/lib/colophon";

import { ColophonIdeas } from "./ColophonIdeas";

const meta = preview.meta({
  title: "About/ColophonIdeas",
  component: ColophonIdeas,
  parameters: { layout: "fullscreen" },
  args: {
    block: COLOPHON_IDEAS_BLOCK,
    ideas: COLOPHON_IDEAS,
  },
});

export const Default = meta.story({});
