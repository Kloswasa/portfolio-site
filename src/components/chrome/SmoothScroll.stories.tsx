import preview from "../../../.storybook/preview";

import { SmoothScroll } from "./SmoothScroll";

const meta = preview.meta({
  title: "Chrome/SmoothScroll",
  component: SmoothScroll,
  parameters: { layout: "fullscreen" },
  args: {
    children: (
      <div className="grid gap-24 p-8">
        <section data-snap-section className="min-h-[70vh] bg-surface p-8">
          First section
        </section>
        <section data-snap-section className="min-h-[70vh] bg-elevated p-8">
          Second section
        </section>
      </div>
    ),
  },
});

export const Default = meta.story({});
