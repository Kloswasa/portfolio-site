import preview from "../../../.storybook/preview";
import { getFeaturedWorkCards } from "@/src/lib/work/data";

import { FeaturedProjectStagger } from "./FeaturedProjectStagger";

const meta = preview.meta({
  title: "Home/FeaturedProjectStagger",
  component: FeaturedProjectStagger,
  parameters: { layout: "fullscreen" },
  args: {
    projects: getFeaturedWorkCards(3),
  },
  render: (args) => (
    <div className="featured-mosaic">
      <FeaturedProjectStagger {...args} />
    </div>
  ),
});

export const Default = meta.story({});
