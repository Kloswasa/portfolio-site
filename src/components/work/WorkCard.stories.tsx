import preview from "../../../.storybook/preview";
import { getFeaturedWorkCards } from "@/src/lib/work/data";
import { getProject } from "@/src/lib/projects";
import { toWorkCardProject } from "@/src/lib/work/data";

import { WorkCard } from "./WorkCard";

const featured = getFeaturedWorkCards(1)[0]!;
const lockedProject = getProject("recipe");
const locked = lockedProject ? toWorkCardProject(lockedProject, 4) : featured;

const meta = preview.meta({
  title: "Work/WorkCard",
  component: WorkCard,
  args: {
    project: featured,
  },
});

export const Default = meta.story({});

export const Featured = meta.story({
  args: { layout: "featured" },
});

export const Locked = meta.story({
  args: { project: locked },
});
