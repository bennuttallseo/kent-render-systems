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

// Review snippets per page, so each page leads with different, relevant
// reviews. Every phrase must be an exact quote: the build fails otherwise.
type Quote = { name: string; phrase: string };
export interface PageReviews {
  heroQuote: Quote;
  // Two names shown on the hero rating card ("X, Y and N more rate Jack 5 stars").
  raters: [string, string];
  pinned: string[];
  highlights: Record<string, string>;
  pricingQuote?: Quote;
  contactQuote?: Quote;
}

export const pageReviews: Record<"home" | "silicone" | "monocouche" | "repair" | "about" | "contact" | "projects" | "projTonbridge" | "projGarden" | "projPlinth", PageReviews> = {
  home: {
    heroQuote: { name: "Colleen Kadwill", phrase: "I have had people knock my door to ask who done it for us" },
    raters: ["Iris", "Gordon Matthews"],
    pinned: pinnedReviews,
    highlights: {},
    contactQuote: { name: "Richard Wyles", phrase: "Would definitely recommend, clean, tidy and efficient." },
  },
  silicone: {
    heroQuote: { name: "Gavin Sweeting", phrase: "So pleased we decided to do this it looks amazing." },
    raters: ["Colleen Kadwill", "Gavin Sweeting"],
    pinned: ["Colleen Kadwill", "Gavin Sweeting", "Katy Whitehead", "Paula Guida", "Iris", "Liam Guida"],
    highlights: {
      "Gavin Sweeting": "Jack is very knowledgeable in what he does.",
      "Paula Guida": "They did a fantastic job",
      Iris: "The rendered walls look amazing",
    },
    pricingQuote: { name: "Colleen Kadwill", phrase: "Price was very good as well" },
    contactQuote: { name: "Paula Guida", phrase: "always extremely professional in their work and knowledge of the process" },
  },
  monocouche: {
    heroQuote: { name: "Gordon Matthews", phrase: "has completely transformed the exteriors of both buildings" },
    raters: ["Gordon Matthews", "Dave Boorman"],
    pinned: ["Gordon Matthews", "Dave Boorman", "Carl Suter", "Liam Guida", "Ralph Bromley"],
    highlights: {
      "Dave Boorman": "talked me through what was the best systems to use on the properties",
      "Carl Suter": "I couldn't be happier with the results",
      "Liam Guida": "Their attention to detail was exceptional",
    },
    pricingQuote: { name: "Craig Deakin", phrase: "a quality clean job at an affordable price" },
    contactQuote: { name: "Liam Guida", phrase: "the team was professional, reliable, and took great pride in their work" },
  },
  repair: {
    heroQuote: { name: "Ebony Owen", phrase: "Jack removed the old tiles from the front of our house and rendered it beautifully" },
    raters: ["Ebony Owen", "Katy Whitehead"],
    pinned: ["Ebony Owen", "Katy Whitehead", "Gavin Sweeting", "Iris", "Ivan Boorman"],
    highlights: {
      "Ebony Owen": "giving it a clean, modern look.",
      "Katy Whitehead": "as we had existing painted brickwork and render to cover over.",
      "Gavin Sweeting": "replace the render on our home with Eco rend",
      Iris: "he was careful to protect the areas I.e windows",
    },
    pricingQuote: { name: "Iris", phrase: "Jack was quick at coming round for a site visit and getting back to us with a price." },
    contactQuote: { name: "Ivan Boorman", phrase: "They turned up on time everyday" },
  },
  about: {
    heroQuote: { name: "Dave Boorman", phrase: "he's very easy to deal with" },
    raters: ["Craig Deakin", "Ralph Bromley"],
    pinned: [],
    highlights: {
      "Craig Deakin": "have used jack and the team for over 10 years",
      "Alex Wear, Wear Builders Kent Ltd": "they delivered on time with high quality workmanship",
      "Dave Boorman": "From start to finish Jack was brilliant",
      "Ralph Bromley": "Jack and his team have carried out multiple jobs for us.",
    },
  },
  contact: {
    heroQuote: { name: "Iris", phrase: "He turned up on the days he said he would and at the time we agreed." },
    raters: ["Richard Wyles", "Lee Pankurst"],
    pinned: ["Iris", "Carl Suter", "Ralph Bromley", "Richard Wyles", "Lee Pankurst", "Ivan Boorman"],
    highlights: {
      Iris: "Jack was quick at coming round for a site visit",
      "Carl Suter": "they were professional, punctual, and incredibly hardworking",
      "Ivan Boorman": "They turned up on time everyday",
    },
    contactQuote: { name: "Iris", phrase: "Communication was spot on" },
  },
  projects: {
    heroQuote: { name: "Ralph Bromley", phrase: "Always delivering a high standard, professional and tidy." },
    raters: ["Ralph Bromley", "Alex Wear, Wear Builders Kent Ltd"],
    pinned: [],
    highlights: {},
  },
  projTonbridge: {
    heroQuote: { name: "Liam Guida", phrase: "We recently had our house rendered, and the results are outstanding." },
    raters: ["Liam Guida", "Carl Suter"],
    pinned: ["Liam Guida", "Carl Suter", "Gordon Matthews", "Iris"],
    highlights: {
      "Carl Suter": "From start to finish, they were professional, punctual, and incredibly hardworking.",
      "Gordon Matthews": "has completely transformed the exteriors of both buildings",
    },
  },
  projGarden: {
    heroQuote: { name: "Mike Long", phrase: "very professional service from start to finish" },
    raters: ["Paula Guida", "Ivan Boorman"],
    pinned: ["Paula Guida", "Mike Long", "Ivan Boorman", "Colleen Kadwill"],
    highlights: {
      "Paula Guida": "They did a fantastic job",
      "Ivan Boorman": "An excellent job, very professional and very clean.",
    },
  },
  projPlinth: {
    heroQuote: { name: "Lee Pankurst", phrase: "A great service and professional workmanship" },
    raters: ["Gavin Sweeting", "Ralph Bromley"],
    pinned: ["Gavin Sweeting", "Lee Pankurst", "Ralph Bromley", "Ebony Owen"],
    highlights: {
      "Gavin Sweeting": "We recently had Jack and his team replace the render on our home with Eco rend.",
    },
  },
};
