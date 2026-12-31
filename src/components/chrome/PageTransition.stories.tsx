import preview from "../../../.storybook/preview";

import { PageTransition } from "./PageTransition";

const meta = preview.meta({
  title: "Chrome/PageTransition",
  component: PageTransition,
  args: {
    children: (
      <p className="font-body text-text">This block fades in when the route changes.</p>
    ),
  },
});

export const Default = meta.story({});
