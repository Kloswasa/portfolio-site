import preview from "../../../.storybook/preview";

import { WorkHeroBotanical } from "./WorkHeroBotanical";

const meta = preview.meta({
  title: "Work/WorkHeroBotanical",
  component: WorkHeroBotanical,
  render: () => (
    <div className="h-96 w-64">
      <WorkHeroBotanical />
    </div>
  ),
});

export const Default = meta.story({});
