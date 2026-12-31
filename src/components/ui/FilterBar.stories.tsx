"use client";

import { useState } from "react";
import preview from "../../../.storybook/preview";

import { FilterBar } from "./FilterBar";

const OPTIONS = [
  { key: "all", label: "All work" },
  { key: "product", label: "Product" },
  { key: "graphic", label: "Graphic" },
] as const;

type FilterKey = (typeof OPTIONS)[number]["key"];

function FilterBarDemo() {
  const [active, setActive] = useState<FilterKey>("all");
  const count = active === "all" ? 12 : 4;

  return (
    <FilterBar
      options={[...OPTIONS]}
      active={active}
      count={count}
      onFilter={setActive}
      containerClassName="work-container"
    />
  );
}

const meta = preview.meta({
  title: "UI/FilterBar",
  component: FilterBar,
  parameters: { layout: "fullscreen" },
  render: () => <FilterBarDemo />,
});

export const Default = meta.story({
  args: {
    options: [...OPTIONS],
    active: "all",
    count: 12,
    onFilter: () => {},
    containerClassName: "work-container",
  },
});
