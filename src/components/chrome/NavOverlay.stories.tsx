"use client";

import { useEffect } from "react";
import preview from "../../../.storybook/preview";
import { NavProvider, useNav } from "@/src/context/NavContext";

import { MenuButton } from "./MenuButton";
import { NavOverlay } from "./NavOverlay";

function OpenNav() {
  const { setNavOpen } = useNav();

  useEffect(() => {
    setNavOpen(true);
  }, [setNavOpen]);

  return (
    <>
      <MenuButton />
      <NavOverlay />
    </>
  );
}

const meta = preview.meta({
  title: "Chrome/NavOverlay",
  component: NavOverlay,
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <NavProvider>
        <Story />
      </NavProvider>
    ),
  ],
  render: () => <OpenNav />,
});

export const Open = meta.story({});
