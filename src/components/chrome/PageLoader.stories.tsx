"use client";

import { useEffect } from "react";
import preview from "../../../.storybook/preview";
import { NavProvider, useNav } from "@/src/context/NavContext";

import { PageLoader } from "./PageLoader";

function LoadingDemo() {
  const { setLoading } = useNav();

  useEffect(() => {
    setLoading(true);
  }, [setLoading]);

  return <PageLoader />;
}

const meta = preview.meta({
  title: "Chrome/PageLoader",
  component: PageLoader,
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <NavProvider>
        <Story />
      </NavProvider>
    ),
  ],
  render: () => <LoadingDemo />,
});

export const Loading = meta.story({});
