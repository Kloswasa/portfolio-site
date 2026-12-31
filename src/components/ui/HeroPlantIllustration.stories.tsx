import preview from "../../../.storybook/preview";

import { HeroPlantIllustration } from "./HeroPlantIllustration";

const meta = preview.meta({
  title: "UI/HeroPlantIllustration",
  component: HeroPlantIllustration,
  args: {
    id: "fern",
    className: "h-80 w-56",
  },
});

export const Fern = meta.story({});

export const Branch = meta.story({
  args: { id: "branch" },
});
