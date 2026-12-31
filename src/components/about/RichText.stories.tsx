import preview from "../../../.storybook/preview";
import { ABOUT_STORY } from "@/src/lib/about";

import { RichText } from "./RichText";

const meta = preview.meta({
  title: "About/RichText",
  component: RichText,
  args: {
    value: ABOUT_STORY.lead,
  },
  render: (args) => (
    <p className="max-w-xl font-body text-text">
      <RichText {...args} />
    </p>
  ),
});

export const Default = meta.story({});
