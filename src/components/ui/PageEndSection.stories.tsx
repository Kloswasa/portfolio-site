import preview from "../../../.storybook/preview";
import { WORK_END_COPY } from "@/src/lib/work/archive";

import { PageEndSection } from "./PageEndSection";

const meta = preview.meta({
  title: "UI/PageEndSection",
  component: PageEndSection,
  args: {
    copy: WORK_END_COPY,
  },
});

export const Default = meta.story({});

export const WithOrnament = meta.story({
  args: { showOrnament: true },
});
