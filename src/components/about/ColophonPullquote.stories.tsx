import preview from "../../../.storybook/preview";
import { COLOPHON_QUOTE } from "@/src/lib/colophon";

import { ColophonPullquote } from "./ColophonPullquote";

const meta = preview.meta({
  title: "About/ColophonPullquote",
  component: ColophonPullquote,
  parameters: { layout: "fullscreen" },
  args: { quote: COLOPHON_QUOTE },
});

export const Default = meta.story({});
