import preview from "../../../.storybook/preview";
import {
  COLOPHON_LAYERS,
  COLOPHON_PIPELINES,
  COLOPHON_SYSTEM_BLOCK,
} from "@/src/lib/colophon";

import { ColophonSystem } from "./ColophonSystem";

const meta = preview.meta({
  title: "About/ColophonSystem",
  component: ColophonSystem,
  parameters: { layout: "fullscreen" },
  args: {
    block: COLOPHON_SYSTEM_BLOCK,
    pipelines: COLOPHON_PIPELINES,
    layers: COLOPHON_LAYERS,
  },
});

export const Default = meta.story({});
