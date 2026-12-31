"use client";

import { useRef } from "react";
import preview from "../../../.storybook/preview";
import type { PlayCanvasHandle } from "@/src/components/play/PlayCanvas";
import type { PlayZoomableImageHandle } from "@/src/components/play/PlayZoomableImage";
import { PLAY_WORKS } from "@/src/lib/play";

import { PlayViewerPlate } from "./PlayViewerPlate";

function PlateDemo() {
  const zoomTargetRef = useRef<PlayZoomableImageHandle | null>(null);
  const canvasHandleRef = useRef<PlayCanvasHandle | null>(null);

  return (
    <div className="max-w-3xl">
      <PlayViewerPlate
        work={PLAY_WORKS[0]!}
        direction={0}
        paused
        zoomTargetRef={zoomTargetRef}
        canvasHandleRef={canvasHandleRef}
      />
    </div>
  );
}

const meta = preview.meta({
  title: "Play/PlayViewerPlate",
  component: PlayViewerPlate,
  render: () => <PlateDemo />,
});

export const Default = meta.story({
  args: {
    work: PLAY_WORKS[0]!,
    direction: 0,
    paused: true,
    zoomTargetRef: { current: null },
    canvasHandleRef: { current: null },
  },
});
