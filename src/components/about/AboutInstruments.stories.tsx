import preview from "../../../.storybook/preview";
import { ABOUT_INSTRUMENTS, ABOUT_INSTRUMENTS_BLOCK } from "@/src/lib/about";

import { AboutInstruments } from "./AboutInstruments";

const meta = preview.meta({
  title: "About/AboutInstruments",
  component: AboutInstruments,
  parameters: { layout: "fullscreen" },
  args: {
    block: ABOUT_INSTRUMENTS_BLOCK,
    groups: ABOUT_INSTRUMENTS,
  },
});

export const Default = meta.story({});
