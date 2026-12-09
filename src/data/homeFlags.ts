// Trust-first homepage: claims that Jack has NOT confirmed yet.
// Every flag is off by default. Turn one on only after Jack confirms the
// wording or the value next to it. Keep TODO notes in this file (source
// comments only): `npm run audit` blocks if the word appears in built HTML.

export const flags = {
  // TODO(Jack): survey lead time. Shows "Jack is booking free surveys for <month>".
  surveyMonthPill: false,
  // TODO(Jack): quote reply time. Shows "Free quotes, reply within <hours> hours".
  replyTimePill: false,
  // TODO(Jack): permission + artwork for Baumit, Weber and EcoRend logos.
  manufacturerLogos: false,
  // TODO(Ben): Formspree file uploads need a paid Formspree plan. Turn on only
  // once the plan supports uploads for form mvzjbqzk.
  photoUpload: false,
  // TODO(Jack): WhatsApp number for photos (may differ from the phone).
  whatsappPhotos: false,
  // TODO(Jack): does he do every job himself, with his own team, or both?
  ownTeamTile: false,
  // TODO(Jack): guarantee length and what it covers, per render system.
  guaranteeDetails: false,
  // TODO(Jack): typical lifespan + guarantee per system on the comparison cards.
  comparisonLifespan: false,
  // TODO(Jack): rough price ranges per system. FAQ shows a price guide when on.
  priceGuide: false,
  // TODO(Jack): how long a typical house takes. Adds that FAQ when on.
  jobDurationFaq: false,
  // TODO(Jack): planning permission answer he is happy to give. Adds that FAQ.
  planningFaq: false,
};

// TODO(Jack): confirm postcode coverage used by the homepage checker
// (CT, ME, DA, BR, TN1 to TN18, TN23 to TN30, SE9).

// Values used when the flags above are on. Placeholders until Jack answers.
export const pending = {
  surveyMonth: "", // TODO(Jack): e.g. "January"
  replyHours: "", // TODO(Jack): e.g. "24"
  whatsappNumber: "", // TODO(Jack): international format, e.g. "447707564597"
  ownTeamTile: {
    title: "Jack does the work",
    body: "", // TODO(Jack): himself, with his own team, or both
  },
  // TODO(Jack): one entry per system once confirmed.
  guarantees: [] as { system: string; length: string; covers: string }[],
  lifespan: {
    silicone: { lifespan: "", guarantee: "" }, // TODO(Jack)
    monocouche: { lifespan: "", guarantee: "" }, // TODO(Jack)
    lime: { lifespan: "", guarantee: "" }, // TODO(Jack)
  } as Record<string, { lifespan: string; guarantee: string }>,
  priceGuide: "", // TODO(Jack): price ranges answer
  jobDuration: "", // TODO(Jack): typical house duration answer
  planning: "", // TODO(Jack): planning permission answer
};
