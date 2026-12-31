import preview from "../../../.storybook/preview";
import { ABOUT_QUOTE } from "@/src/lib/about";

import { AboutQuote } from "./AboutQuote";

const meta = preview.meta({
  title: "About/AboutQuote",
  component: AboutQuote,
  parameters: { layout: "fullscreen" },
  args: { quote: ABOUT_QUOTE },
});

export const Default = meta.story({});
