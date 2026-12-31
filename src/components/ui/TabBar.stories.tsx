"use client";

import { useId, useState } from "react";
import preview from "../../../.storybook/preview";

import { TabBar, TabBarTab } from "./TabBar";

const TABS = [
  { key: "product", label: "Product" },
  { key: "pack", label: "Pack" },
  { key: "graphic", label: "Graphic" },
] as const;

function TabBarDemo() {
  const baseId = useId();
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("product");

  return (
    <TabBar aria-label="Work categories">
      {TABS.map((item) => (
        <TabBarTab
          key={item.key}
          id={`${baseId}-${item.key}`}
          active={tab === item.key}
          onClick={() => setTab(item.key)}
        >
          {item.label}
        </TabBarTab>
      ))}
    </TabBar>
  );
}

const meta = preview.meta({
  title: "UI/TabBar",
  component: TabBar,
  render: () => <TabBarDemo />,
});

export const Default = meta.story({
  args: { children: null },
});
