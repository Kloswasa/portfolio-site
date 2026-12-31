import preview from "../../../.storybook/preview";

import { LockedCaseStudy } from "./LockedCaseStudy";
import { lockedProject } from "@/src/lib/storybook/case-study-fixtures";

const meta = preview.meta({
  title: "Case study/LockedCaseStudy",
  component: LockedCaseStudy,
  parameters: { layout: "fullscreen" },
  args: { project: lockedProject() },
});

export const Default = meta.story({});
