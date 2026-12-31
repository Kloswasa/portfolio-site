import preview from "../../../../.storybook/preview";
import { quizGameStory } from "@/src/lib/storybook/case-study-fixtures";

import { MajorCaseStudyNext } from "./MajorCaseStudyNext";

const data = quizGameStory();

const meta = preview.meta({
  title: "Case study/MajorCaseStudyNext",
  component: MajorCaseStudyNext,
  parameters: { layout: "fullscreen" },
  args: {
    nextProject: data.nextProject,
    index: data.nextIndex,
  },
});

export const Default = meta.story({});
