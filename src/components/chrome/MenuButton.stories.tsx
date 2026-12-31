import preview from "../../../.storybook/preview";
import { NavProvider } from "@/src/context/NavContext";

import { MenuButton } from "./MenuButton";

const meta = preview.meta({
  title: "Chrome/MenuButton",
  component: MenuButton,
  decorators: [
    (Story) => (
      <NavProvider>
        <Story />
      </NavProvider>
    ),
  ],
});

export const Default = meta.story({});
