import preview from "../../../../.storybook/preview";
import { quizGameStory } from "@/src/lib/storybook/case-study-fixtures";

import { MajorCaseStudyHero } from "./MajorCaseStudyHero";

const data = quizGameStory();

const meta = preview.meta({
  title: "Case study/MajorCaseStudyHero",
  component: MajorCaseStudyHero,
  parameters: { layout: "fullscreen" },
  args: {
    hero: data.caseStudy.hero,
    project: data.project,
    experienceLink: data.experienceLink,
  },
});

export const Default = meta.story({});
