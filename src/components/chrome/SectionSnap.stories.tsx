import preview from "../../../.storybook/preview";

import { SectionSnap } from "./SectionSnap";
import { SmoothScroll } from "./SmoothScroll";

const meta = preview.meta({
  title: "Chrome/SectionSnap",
  component: SectionSnap,
  parameters: { layout: "fullscreen" },
  render: () => (
    <SmoothScroll>
      <SectionSnap />
      <div className="grid gap-24 p-8">
        <section data-snap-section className="min-h-[70vh] bg-surface p-8">
          First snap section
        </section>
        <section data-snap-section className="min-h-[70vh] bg-elevated p-8">
          Second snap section
        </section>
      </div>
    </SmoothScroll>
  ),
});

export const Default = meta.story({});
