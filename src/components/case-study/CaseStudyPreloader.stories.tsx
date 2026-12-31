import preview from "../../../.storybook/preview";

import { CaseStudyPreloader } from "./CaseStudyPreloader";

const meta = preview.meta({
  title: "Case study/CaseStudyPreloader",
  component: CaseStudyPreloader,
  args: {
    imageUrls: ["/projects/quiz-game/quiz-game-cover.png"],
    children: (
      <p className="font-body text-text">Case study content after preload.</p>
    ),
  },
});

export const Default = meta.story({});
