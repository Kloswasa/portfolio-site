import preview from "../../../.storybook/preview";
import { PLAY_WORKS } from "@/src/lib/play";

import { PlayCard } from "./PlayCard";

const meta = preview.meta({
  title: "Play/PlayCard",
  component: PlayCard,
  args: {
    work: PLAY_WORKS[0]!,
    motionPaused: true,
    onOpen: () => {},
  },
  render: (args) => (
    <div className="max-w-sm">
      <PlayCard {...args} />
    </div>
  ),
});

export const Default = meta.story({});
