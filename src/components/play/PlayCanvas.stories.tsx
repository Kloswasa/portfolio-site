import preview from "../../../.storybook/preview";

import { PlayCanvas } from "./PlayCanvas";

const meta = preview.meta({
  title: "Play/PlayCanvas",
  component: PlayCanvas,
  args: {
    sketch: "phyllotaxis",
    paused: false,
    className: "h-96 w-full",
  },
  render: (args) => (
    <div className="h-96 w-full max-w-xl overflow-hidden bg-bg">
      <PlayCanvas {...args} />
    </div>
  ),
});

export const Phyllotaxis = meta.story({});
