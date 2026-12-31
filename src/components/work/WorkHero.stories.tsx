import preview from "../../../.storybook/preview";
import { WORK_HERO_META } from "@/src/lib/work/archive";

import { WorkHero } from "./WorkHero";

const meta = preview.meta({
  title: "Work/WorkHero",
  component: WorkHero,
  parameters: { layout: "fullscreen" },
  args: {
    meta: WORK_HERO_META,
  },
});

export const Default = meta.story({});
