import preview from "../../../../.storybook/preview";

import { MajorReadingBar } from "./MajorReadingBar";

const meta = preview.meta({
  title: "Case study/MajorReadingBar",
  component: MajorReadingBar,
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="min-h-[200vh]">
      <MajorReadingBar />
      <p className="p-8 font-body text-text">Scroll to see the reading bar move.</p>
    </div>
  ),
});

export const Default = meta.story({});
