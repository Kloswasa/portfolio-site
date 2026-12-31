"use client";

import preview from "../../../.storybook/preview";

import { HoverRippleLayer, useHoverRipple } from "./HoverRipple";

function HoverRippleDemo() {
  const { onMouseEnter, onClick, ripples, duration, startOpacity } =
    useHoverRipple<HTMLButtonElement>();

  return (
    <button
      type="button"
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      className="btn btn-outline relative overflow-hidden"
    >
      <HoverRippleLayer
        ripples={ripples}
        duration={duration}
        startOpacity={startOpacity}
        color="var(--color-primary)"
      />
      <span className="relative">Hover or click</span>
    </button>
  );
}

const meta = preview.meta({
  title: "UI/HoverRipple",
  component: HoverRippleLayer,
  render: () => <HoverRippleDemo />,
});

export const Default = meta.story({
  args: { ripples: [] },
});
