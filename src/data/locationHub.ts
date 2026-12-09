export interface HubTown {
  label: string;
  href: string | null;
}

export interface HubGroup {
  id: string;
  title: string;
  description: string;
  towns: HubTown[];
}

export const locationHubGroups: HubGroup[] = [
  {
    id: "east-kent",
    title: "East Kent",
    description:
      "From our Whitstable base along the north Kent coast and inland to Canterbury, Ashford and the east Kent towns.",
    towns: [
      { label: "Whitstable", href: "/rendering-whitstable" },
      { label: "Herne Bay", href: "/rendering-herne-bay" },
      { label: "Canterbury", href: "/rendering-canterbury" },
      { label: "Faversham", href: "/rendering-faversham" },
      { label: "Sittingbourne", href: "/rendering-sittingbourne" },
      { label: "Ashford", href: "/rendering-ashford" },
      { label: "Folkestone", href: "/rendering-folkestone" },
      { label: "Dover", href: "/rendering-dover" },
      { label: "Deal", href: "/rendering-deal" },
      { label: "Sandwich", href: "/rendering-sandwich" },
      { label: "Margate", href: "/rendering-margate" },
      { label: "Ramsgate", href: "/rendering-ramsgate" },
      { label: "Broadstairs", href: "/rendering-broadstairs" },
    ],
  },
  {
    id: "mid-west",
    title: "Mid and West Kent",
    description:
      "County towns and commuter areas across mid and west Kent, covered regularly from our Whitstable base.",
    towns: [
      { label: "Maidstone", href: "/rendering-maidstone" },
      { label: "Medway", href: "/rendering-medway" },
      { label: "Tonbridge", href: "/rendering-tonbridge" },
      { label: "Tunbridge Wells", href: "/rendering-tunbridge-wells" },
    ],
  },
  {
    id: "border",
    title: "South East London and Kent Border",
    description:
      "Suburban towns and boroughs along the Kent and south east London border where we carry out rendering work.",
    towns: [
      { label: "Bromley", href: "/rendering-bromley" },
      { label: "Sidcup", href: "/rendering-sidcup" },
      { label: "Chislehurst", href: "/rendering-chislehurst" },
      { label: "Orpington", href: "/rendering-orpington" },
      { label: "Bexley", href: "/rendering-bexley" },
      { label: "Bexleyheath", href: "/rendering-bexleyheath" },
      { label: "Erith", href: "/rendering-erith" },
      { label: "Eltham", href: "/rendering-eltham" },
      { label: "Swanley", href: "/rendering-swanley" },
    ],
  },
];

export const locationHrefByLabel = Object.fromEntries(
  locationHubGroups
    .flatMap((g) => g.towns)
    .filter((t) => t.href)
    .map((t) => [t.label, t.href as string])
);

export const footerAreaLinks: HubTown[] = [
  { label: "Whitstable", href: "/rendering-whitstable" },
  { label: "Herne Bay", href: "/rendering-herne-bay" },
  { label: "Canterbury", href: "/rendering-canterbury" },
  { label: "Faversham", href: "/rendering-faversham" },
  { label: "Sittingbourne", href: "/rendering-sittingbourne" },
  { label: "Ashford", href: "/rendering-ashford" },
  { label: "Folkestone", href: "/rendering-folkestone" },
];

// Approximate town centres, used only to pick the nearest towns for the
// "Rendering near ..." links on each town page.
const townCoords: Record<string, [number, number]> = {
  Whitstable: [51.361, 1.026],
  "Herne Bay": [51.373, 1.128],
  Canterbury: [51.28, 1.079],
  Faversham: [51.316, 0.891],
  Sittingbourne: [51.34, 0.733],
  Ashford: [51.146, 0.875],
  Folkestone: [51.081, 1.166],
  Dover: [51.127, 1.313],
  Deal: [51.223, 1.401],
  Sandwich: [51.275, 1.339],
  Margate: [51.389, 1.386],
  Ramsgate: [51.336, 1.416],
  Broadstairs: [51.36, 1.433],
  Maidstone: [51.272, 0.523],
  Medway: [51.38, 0.53],
  Tonbridge: [51.195, 0.275],
  "Tunbridge Wells": [51.132, 0.263],
  Bromley: [51.406, 0.015],
  Sidcup: [51.427, 0.104],
  Chislehurst: [51.417, 0.068],
  Orpington: [51.375, 0.099],
  Bexley: [51.441, 0.148],
  Bexleyheath: [51.457, 0.143],
  Erith: [51.48, 0.178],
  Eltham: [51.451, 0.052],
  Swanley: [51.397, 0.173],
};

// The nearest town pages to `town`, closest first.
export function nearbyTowns(town: string, count = 6): { label: string; href: string }[] {
  const here = townCoords[town];
  if (!here) throw new Error(`nearbyTowns: no coordinates for "${town}"`);
  const km = ([a, b]: [number, number]) => {
    const dLat = (a - here[0]) * 111;
    const dLon = (b - here[1]) * 111 * Math.cos((here[0] * Math.PI) / 180);
    return Math.hypot(dLat, dLon);
  };
  return Object.entries(locationHrefByLabel)
    .filter(([label]) => label !== town)
    .map(([label, href]) => ({ label, href, d: km(townCoords[label]) }))
    .sort((x, y) => x.d - y.d)
    .slice(0, count)
    .map(({ label, href }) => ({ label, href }));
}
