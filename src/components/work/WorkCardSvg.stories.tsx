import preview from "../../../.storybook/preview";

import { WorkCardSvg } from "./WorkCardSvg";

const meta = preview.meta({
  title: "Work/WorkCardSvg",
  component: WorkCardSvg,
  args: { variant: 1 },
  render: (args) => (
    <div className="h-64 w-48 bg-surface">
      <WorkCardSvg {...args} />
    </div>
  ),
});

export const Variant1 = meta.story({});
export const Variant2 = meta.story({ args: { variant: 2 } });
export const Variant3 = meta.story({ args: { variant: 3 } });
export const Variant4 = meta.story({ args: { variant: 4 } });
export const Variant5 = meta.story({ args: { variant: 5 } });
