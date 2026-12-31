import preview from "../../../.storybook/preview";

import { NavRippleLink } from "./NavRippleLink";

const meta = preview.meta({
  title: "UI/NavRippleLink",
  component: NavRippleLink,
  args: {
    href: "/work",
    children: "Work",
  },
  render: (args) => (
    <div className="inline-flex border border-border-subtle bg-bg">
      <NavRippleLink {...args} />
      <NavRippleLink href="/play">Play</NavRippleLink>
      <NavRippleLink href="/about">About</NavRippleLink>
    </div>
  ),
});

export const Default = meta.story({});
