import preview from "../../../../.storybook/preview";
import { quizGameStory } from "@/src/lib/storybook/case-study-fixtures";

import { MajorChapterNav } from "./MajorChapterNav";

const data = quizGameStory();

const meta = preview.meta({
  title: "Case study/MajorChapterNav",
  component: MajorChapterNav,
  args: { sections: data.nav },
  render: (args) => (
    <div className="grid gap-8">
      <MajorChapterNav {...args} />
      {data.nav
        .filter((section) => section.id !== "next")
        .map((section) => (
          <section key={section.id} id={section.id} className="min-h-40 bg-surface p-6">
            {section.label}
          </section>
        ))}
    </div>
  ),
});

export const Default = meta.story({});
