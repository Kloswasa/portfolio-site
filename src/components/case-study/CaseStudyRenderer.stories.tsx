import preview from "../../../.storybook/preview";

import { CaseStudyRenderer } from "./CaseStudyRenderer";
import { quizGameStory } from "@/src/lib/storybook/case-study-fixtures";

const data = quizGameStory();

const meta = preview.meta({
  title: "Case study/CaseStudyRenderer",
  component: CaseStudyRenderer,
  parameters: { layout: "fullscreen" },
  args: {
    caseStudy: data.caseStudy,
    project: data.project,
    nextProject: data.nextProject,
    nextIndex: data.nextIndex,
  },
});

export const Default = meta.story({});
