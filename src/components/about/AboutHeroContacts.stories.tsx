import preview from "../../../.storybook/preview";
import { ABOUT_HERO_META } from "@/src/lib/about";

import { AboutHeroContacts } from "./AboutHeroContacts";

const meta = preview.meta({
  title: "About/AboutHeroContacts",
  component: AboutHeroContacts,
  args: {
    heading: ABOUT_HERO_META.contactHeading,
    links: ABOUT_HERO_META.contacts,
    socials: ABOUT_HERO_META.socials,
  },
});

export const Default = meta.story({});
