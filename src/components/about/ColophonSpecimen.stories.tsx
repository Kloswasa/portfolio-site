import preview from "../../../.storybook/preview";
import { COLOPHON_BRIEF } from "@/src/lib/colophon";

import { ColophonSpecimen } from "./ColophonSpecimen";

const meta = preview.meta({
  title: "About/ColophonSpecimen",
  component: ColophonSpecimen,
  args: {
    label: COLOPHON_BRIEF.specimenLabel,
    stampValue: COLOPHON_BRIEF.stampValue,
    stampLabel: COLOPHON_BRIEF.stampLabel,
  },
});

export const Default = meta.story({});
