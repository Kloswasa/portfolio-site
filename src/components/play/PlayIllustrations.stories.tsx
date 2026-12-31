import preview from "../../../.storybook/preview";

import { PlayIllustration } from "./PlayIllustrations";

const meta = preview.meta({
  title: "Play/PlayIllustration",
  component: PlayIllustration,
  args: {
    name: "fern",
    className: "h-80 w-56",
  },
});

export const Fern = meta.story({});
export const Lotus = meta.story({ args: { name: "lotus" } });
export const WaxFlower = meta.story({ args: { name: "wax-flower" } });
