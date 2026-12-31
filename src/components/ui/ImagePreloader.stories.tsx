import preview from "../../../.storybook/preview";

import { ImagePreloader } from "./ImagePreloader";

const meta = preview.meta({
  title: "UI/ImagePreloader",
  component: ImagePreloader,
  args: {
    imageUrls: ["/projects/quiz-game/quiz-game-cover.png"],
    children: (
      <p className="font-body text-text">Content appears after images preload.</p>
    ),
  },
});

export const Default = meta.story({});
