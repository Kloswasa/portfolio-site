import preview from "../../../.storybook/preview";

import { ContactForm } from "./ContactForm";

const meta = preview.meta({
  title: "Home/ContactForm",
  component: ContactForm,
});

export const Default = meta.story({});
