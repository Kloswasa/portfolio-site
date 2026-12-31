import preview from "../../../.storybook/preview";

import { SectionBlockHead } from "./SectionBlockHead";

const meta = preview.meta({
  title: "UI/SectionBlockHead",
  component: SectionBlockHead,
  args: {
    title: "Illustration",
    infoStrong: "Digital",
    infoDetail: "6 plates · mixed media",
  },
});

export const Default = meta.story({});
