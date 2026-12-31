import preview from "../../../.storybook/preview";

import { HeroSection } from "./HeroSection";

const meta = preview.meta({
  title: "Home/HeroSection",
  component: HeroSection,
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({});
