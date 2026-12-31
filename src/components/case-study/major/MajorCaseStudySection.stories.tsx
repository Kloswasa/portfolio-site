import preview from "../../../../.storybook/preview";
import { quizGameStory } from "@/src/lib/storybook/case-study-fixtures";

import { MajorCaseStudySection } from "./MajorCaseStudySection";

const data = quizGameStory();

const meta = preview.meta({
  title: "Case study/MajorCaseStudySection",
  component: MajorCaseStudySection,
  parameters: { layout: "fullscreen" },
  args: {
    id: "brief",
    section: data.caseStudy.sections.brief,
  },
});

export const Brief = meta.story({});
