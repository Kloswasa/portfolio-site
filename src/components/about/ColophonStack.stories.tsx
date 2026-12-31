import preview from "../../../.storybook/preview";
import { COLOPHON_STACK, COLOPHON_STACK_BLOCK } from "@/src/lib/colophon";

import { ColophonStack } from "./ColophonStack";

const meta = preview.meta({
  title: "About/ColophonStack",
  component: ColophonStack,
  parameters: { layout: "fullscreen" },
  args: {
    block: COLOPHON_STACK_BLOCK,
    groups: COLOPHON_STACK,
  },
});

export const Default = meta.story({});
