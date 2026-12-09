// Shared copy for the trust-first pages (homepage and service pages).
// Unconfirmed claims stay behind flags in homeFlags.ts.
import { flags, pending } from "./homeFlags";

// Availability pill: confirmed fallback unless Jack confirms a month or reply time.
export function availabilityPill(fallback = "Free, no-obligation quotes across Kent"): string {
  if (flags.surveyMonthPill && pending.surveyMonth) return `Jack is booking free surveys for ${pending.surveyMonth}`;
  if (flags.replyTimePill && pending.replyHours) return `Free quotes, reply within ${pending.replyHours} hours`;
  return fallback;
}

// TODO(Jack): confirm these four are his strongest promises.
export const heroTicks = [
  "Manufacturer-backed guarantees",
  "Baumit and Weber approved",
  "Fully insured",
  "Free, no-obligation quotes",
];

// TODO(Jack): logo artwork + permission. Text badges until then.
export const trustItems = [
  { name: "Baumit", note: "Approved Installer", logo: "" },
  { name: "Weber", note: "Registered Applicator", logo: "" },
  { name: "EcoRend", note: "Registered Contractor", logo: "" },
  { name: "EWI", note: "Accredited Installer", logo: "" },
];

// Pinned first: finish, tidiness, a town or a named system.
export const pinnedReviews = [
  "Iris",
  "Colleen Kadwill",
  "Gordon Matthews",
  "Craig Deakin",
  "Liam Guida",
  "Gavin Sweeting",
  "Ebony Owen",
  "Alex Wear, Wear Builders Kent Ltd",
];

// Exact phrases from each review, shown in bold. Words are never changed.
export const reviewHighlights: Record<string, string> = {
  Iris: "He left a tidy site at the end of each day.",
  "Colleen Kadwill": "The finish is flawless.",
  "Gordon Matthews": "The quality of the finish is outstanding",
  "Craig Deakin": "quality clean job",
  "Liam Guida": "they kept everything clean and tidy throughout the project",
  "Gavin Sweeting": "The finish is excellent",
  "Ebony Owen": "The quality of the workmanship is outstanding.",
  "Alex Wear, Wear Builders Kent Ltd": "delivered on time with high quality workmanship and left site clean and tidy",
  "Paula Guida": "very clean workers",
  "Ivan Boorman": "very professional and very clean",
  "Carl Suter": "professional, punctual, and incredibly hardworking",
  "Ralph Bromley": "Always delivering a high standard, professional and tidy.",
  "Dave Boorman": "talked me through what was the best systems to use",
  "Katy Whitehead": "Jack was very knowledgable with the options and products available to us",
};

export const ownerTiles = [
  {
    icon: "phone" as const,
    title: "You talk to the renderer",
    body: "No call centre or sales team. Jack is a time-served renderer and picks up himself.",
  },
  {
    icon: "chat" as const,
    title: "Straight advice",
    body: "He tells you which render system suits your walls and why, before you spend a penny.",
  },
  flags.ownTeamTile && pending.ownTeamTile.body
    ? { icon: "team" as const, title: pending.ownTeamTile.title, body: pending.ownTeamTile.body }
    : {
        icon: "trowel" as const,
        title: "Nearly 20 years in the trade",
        body: "Rendering and plastering across Kent for almost two decades.",
      },
];
