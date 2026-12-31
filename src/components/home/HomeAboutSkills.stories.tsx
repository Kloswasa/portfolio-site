import preview from "../../../.storybook/preview";
import { ABOUT_HOME_TEASER } from "@/src/lib/about";

import { HomeAboutSkills } from "./HomeAboutSkills";

const meta = preview.meta({
  title: "Home/HomeAboutSkills",
  component: HomeAboutSkills,
  args: {
    groups: ABOUT_HOME_TEASER.skillGroups,
  },
});

export const Default = meta.story({});
