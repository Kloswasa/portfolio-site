import preview from "../../../../.storybook/preview";
import { quizGameStory } from "@/src/lib/storybook/case-study-fixtures";

import { MajorCaseStudyView } from "./MajorCaseStudyView";

const data = quizGameStory();

const meta = preview.meta({
  title: "Case study/MajorCaseStudyView",
  component: MajorCaseStudyView,
  parameters: { layout: "fullscreen" },
  args: {
    caseStudy: data.caseStudy,
    project: data.project,
    nextProject: data.nextProject,
    nextIndex: data.nextIndex,
  },
});

export const Default = meta.story({});
