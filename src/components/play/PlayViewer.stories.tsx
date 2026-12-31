import preview from "../../../.storybook/preview";
import { PLAY_WORKS } from "@/src/lib/play";

import { PlayViewer } from "./PlayViewer";

const meta = preview.meta({
  title: "Play/PlayViewer",
  component: PlayViewer,
  parameters: { layout: "fullscreen" },
  args: {
    works: PLAY_WORKS,
    currentIndex: 0,
    open: true,
    motionPaused: true,
    onClose: () => {},
    onNavigate: () => {},
  },
});

export const Open = meta.story({});
