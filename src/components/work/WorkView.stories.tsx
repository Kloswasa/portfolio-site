import preview from "../../../.storybook/preview";
import {
  WORK_ARCHIVE_PROJECTS,
  WORK_END_COPY,
  WORK_FILTER_OPTIONS,
  WORK_HERO_META,
} from "@/src/lib/work/archive";

import { WorkView } from "./WorkView";

const meta = preview.meta({
  title: "Work/WorkView",
  component: WorkView,
  parameters: { layout: "fullscreen" },
  args: {
    projects: WORK_ARCHIVE_PROJECTS,
    filterOptions: WORK_FILTER_OPTIONS,
    heroMeta: WORK_HERO_META,
    endCopy: WORK_END_COPY,
  },
});

export const Default = meta.story({});
