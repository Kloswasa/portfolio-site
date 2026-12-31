import preview from "../../../.storybook/preview";

import { ScrollReveal } from "./ScrollReveal";

const meta = preview.meta({
  title: "Motion/ScrollReveal",
  component: ScrollReveal,
  args: {
    children: (
      <div className="bg-surface p-6 font-body text-text">
        This block fades and lifts into view.
      </div>
    ),
  },
});

export const Default = meta.story({});

export const Immediate = meta.story({
  args: { revealOnScroll: false },
});
