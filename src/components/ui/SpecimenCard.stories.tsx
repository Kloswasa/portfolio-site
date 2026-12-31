import preview from "../../../.storybook/preview";

import { SpecimenCard } from "./SpecimenCard";

const cover = (
  <div
    className="specimen-card__cover"
    style={{
      background:
        "linear-gradient(145deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
    }}
    aria-hidden
  />
);

const meta = preview.meta({
  title: "UI/SpecimenCard",
  component: SpecimenCard,
  args: {
    media: cover,
    mediaProps: { "data-photo": "" },
    frame: "01",
    stampValue: "2026",
    stampLabel: "Product",
    classification: "Product Design",
    title: "Australia Calls",
    tags: ["Next.js", "Illustration"],
    description: "A personality quiz for first trips in Australia.",
    variant: "polaroid",
  },
  render: (args) => (
    <article
      className={
        args.variant === "polaroid"
          ? "specimen-card specimen-card--polaroid"
          : "specimen-card"
      }
    >
      <SpecimenCard {...args} />
    </article>
  ),
});

export const Polaroid = meta.story({});

export const Overlay = meta.story({
  args: { variant: "overlay" },
});

export const Locked = meta.story({
  args: { locked: true, lockLabel: "Under documentation" },
});
