import preview from "../../../.storybook/preview";

import { CaseStudySkeleton } from "./CaseStudySkeleton";

const meta = preview.meta({
  title: "Case study/CaseStudySkeleton",
  component: CaseStudySkeleton,
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({});
