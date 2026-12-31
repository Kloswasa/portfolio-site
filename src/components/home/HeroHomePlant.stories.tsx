import preview from "../../../.storybook/preview";

import { HeroHomePlant } from "./HeroHomePlant";

const meta = preview.meta({
  title: "Home/HeroHomePlant",
  component: HeroHomePlant,
  render: () => (
    <div className="h-[28rem] w-72">
      <HeroHomePlant />
    </div>
  ),
});

export const Default = meta.story({});
