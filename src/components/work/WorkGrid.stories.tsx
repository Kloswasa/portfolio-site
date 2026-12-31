import preview from "../../../.storybook/preview";
import { WORK_ARCHIVE_PROJECTS } from "@/src/lib/work/archive";

import { WorkGrid } from "./WorkGrid";

const meta = preview.meta({
  title: "Work/WorkGrid",
  component: WorkGrid,
  parameters: { layout: "fullscreen" },
  args: {
    projects: WORK_ARCHIVE_PROJECTS.slice(0, 6),
  },
});

export const Default = meta.story({});

export const Empty = meta.story({
  args: { projects: [] },
});
