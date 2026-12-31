import { definePreview } from "@storybook/nextjs-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import addonVitest from "@storybook/addon-vitest";
import { Asul, Ephesis, Fraunces, Lato } from "next/font/google";

import "../app/globals.css";

const headingFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const bodyFont = Lato({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["100", "300", "400", "700", "900"],
  style: ["normal", "italic"],
});

const monoFont = Asul({
  subsets: ["latin"],
  variable: "--font-asul",
  display: "swap",
  weight: ["400", "700"],
});

const subFont = Ephesis({
  subsets: ["latin"],
  variable: "--font-ephesis",
  display: "swap",
  weight: "400",
});

const fontVariables = [
  headingFont.variable,
  subFont.variable,
  bodyFont.variable,
  monoFont.variable,
].join(" ");

export default definePreview({
  addons: [addonDocs(), addonA11y(), addonVitest()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    nextjs: {
      appDirectory: true,
    },
    backgrounds: {
      disable: true,
    },
  },
  globalTypes: {
    theme: {
      description: "Portfolio color theme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "dark",
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme === "light" ? "light" : "dark";
      const fullscreen = context.parameters.layout === "fullscreen";

      return (
        <div
          className={[
            fontVariables,
            theme === "dark" ? "dark" : "",
            "min-h-dvh bg-bg text-text antialiased",
            fullscreen ? "" : "p-8",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <Story />
        </div>
      );
    },
  ],
});
