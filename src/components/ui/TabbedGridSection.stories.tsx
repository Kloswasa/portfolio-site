import preview from "../../../.storybook/preview";

import { TabbedGridSection } from "./TabbedGridSection";

type DemoTab = "alpha" | "beta" | "gamma";

const ITEMS: Record<DemoTab, { id: string; label: string }[]> = {
  alpha: [
    { id: "a1", label: "Alpha one" },
    { id: "a2", label: "Alpha two" },
  ],
  beta: [{ id: "b1", label: "Beta one" }],
  gamma: [],
};

const meta = preview.meta({
  title: "UI/TabbedGridSection",
  component: TabbedGridSection,
  parameters: { layout: "fullscreen" },
  render: () => (
    <TabbedGridSection<DemoTab, { id: string; label: string }>
      tabs={[
        { key: "alpha", label: "Alpha" },
        { key: "beta", label: "Beta" },
        { key: "gamma", label: "Gamma" },
      ]}
      defaultTab="alpha"
      tabAriaLabel="Demo categories"
      title="Tabbed grid shell"
      description="Shared header, TabBar, and responsive grid used on Work and Play."
      getItems={(tab) => ITEMS[tab]}
      getItemKey={(item) => item.id}
      renderItem={(item) => (
        <div className="card p-5 font-body text-sm text-text">{item.label}</div>
      )}
      emptyMessage="Nothing in this tab yet."
    />
  ),
});

export const Default = meta.story({
  args: {
    tabs: [{ key: "alpha", label: "Alpha" }],
    defaultTab: "alpha",
    tabAriaLabel: "Demo categories",
    title: "Tabbed grid shell",
    description: "Shared header, TabBar, and responsive grid.",
    getItems: () => [],
    getItemKey: (item) => (item as { id: string }).id,
    renderItem: () => null,
  },
});
