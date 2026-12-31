import preview from "../../../../.storybook/preview";
import { quizGameStory } from "@/src/lib/storybook/case-study-fixtures";

import { MajorContentBlocks } from "./MajorContentBlocks";

const data = quizGameStory();

const meta = preview.meta({
  title: "Case study/MajorContentBlocks",
  component: MajorContentBlocks,
  args: {
    blocks: data.caseStudy.sections.brief.blocks,
  },
});

export const BriefBlocks = meta.story({});
