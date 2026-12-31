import preview from "../../../.storybook/preview";

import { SnapItem, SnapSectionReveal } from "./SnapSectionReveal";

const meta = preview.meta({
  title: "Motion/SnapSectionReveal",
  component: SnapSectionReveal,
  render: () => (
    <SnapSectionReveal immediate className="grid gap-4">
      <SnapItem className="bg-surface p-4 font-body text-sm text-text">
        First item
      </SnapItem>
      <SnapItem className="bg-surface p-4 font-body text-sm text-text">
        Second item
      </SnapItem>
      <SnapItem className="bg-surface p-4 font-body text-sm text-text">
        Third item
      </SnapItem>
    </SnapSectionReveal>
  ),
});

export const Default = meta.story({
  args: { children: null },
});
