import preview from "../../../.storybook/preview";
import { playImageSrc } from "@/src/lib/play/utils";
import { PLAY_WORKS } from "@/src/lib/play";

import { PlayZoomableImage } from "./PlayZoomableImage";

const work = PLAY_WORKS[0]!;

const meta = preview.meta({
  title: "Play/PlayZoomableImage",
  component: PlayZoomableImage,
  args: {
    src: playImageSrc(work.imageSrc ?? ""),
    alt: work.imageAlt ?? work.title,
    wheelZoom: true,
    className: "h-96 w-full object-contain",
  },
  render: (args) => (
    <div className="h-96 max-w-xl overflow-hidden bg-surface">
      <PlayZoomableImage {...args} />
    </div>
  ),
});

export const Default = meta.story({});
