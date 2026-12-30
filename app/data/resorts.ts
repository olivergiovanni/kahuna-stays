export type IslandId = "all" | "melemele" | "akala" | "ulaula" | "poni";

export interface IslandFilter {
  id: IslandId;
  label: string;
  selectLabel: string;
}

export interface Resort {
  id: Exclude<IslandId, "all">;
  islandLabel: string;
  islandShortLabel: string;
  name: string;
  pricePerNight: string;
  priceShort: string;
  description: string;
  shortDescription: string;
  capacity: string;
  image: string;
  imageAlt: string;
}

export interface GetawayPass {
  badge: string;
  title: string;
  description: string;
  perk: string;
  showOnMobile: boolean;
}

export interface ResortPerk {
  id: "concierge" | "breakfast" | "transfers";
  title: string;
  description: string;
  shortDescription: string;
  iconColorClass: string;
}

export const ISLAND_FILTERS: IslandFilter[] = [
  { id: "all", label: "All islands", selectLabel: "All 4 Alola Islands" },
  { id: "melemele", label: "Melemele", selectLabel: "Melemele — Iki Town" },
  { id: "akala", label: "Akala", selectLabel: "Akala — Brooklet Hill" },
  { id: "ulaula", label: "Ula'ula", selectLabel: "Ula'ula — Tapu Village" },
  { id: "poni", label: "Poni", selectLabel: "Poni — Poni Breaker" },
];

export const RESORTS: Resort[] = [
  {
    id: "melemele",
    islandLabel: "Melemele Island · Iki Town",
    islandShortLabel: "Melemele",
    name: "Iki Town Heritage Inn",
    pricePerNight: "$240 / night",
    priceShort: "$240/nt",
    description:
      "Timbered courtyard suites steps from Mahalo Trail with private partner Pokémon garden terraces and Kahuna Hala's tea pavilion.",
    shortDescription:
      "Timbered courtyard suites steps from Mahalo Trail with partner Pokémon garden terraces.",
    capacity: "4 guests · 2 partners",
    image: "/images/image_2.png",
    imageAlt: "Iki Town Heritage Inn courtyard and lanai on Melemele Island",
  },
  {
    id: "akala",
    islandLabel: "Akala Island · Brooklet Hill",
    islandShortLabel: "Akala",
    name: "Brooklet Hill Eco-Cabins",
    pricePerNight: "$295 / night",
    priceShort: "$295/nt",
    description:
      "Cedar waterfall cabins tucked beneath Lush Jungle canopy, complete with Lapras Paddle docks and volcanic stone soaking tubs.",
    shortDescription:
      "Cedar waterfall cabins beneath Lush Jungle canopy with Lapras Paddle docks.",
    capacity: "2 guests · 2 partners",
    image: "/images/image_3.png",
    imageAlt: "Brooklet Hill Eco-Cabins beside emerald waterfall pool on Akala Island",
  },
  {
    id: "ulaula",
    islandLabel: "Ula'ula Island · Tapu Village",
    islandShortLabel: "Ula'ula",
    name: "Tapu Village Cliffside Suites",
    pricePerNight: "$320 / night",
    priceShort: "$320/nt",
    description:
      "Basalt-walled oceanfront suites gazing toward Mount Lanakila, with stargazing decks aligned to Hokulani Observatory.",
    shortDescription:
      "Basalt oceanfront suites gazing toward Mount Lanakila and Hokulani Observatory.",
    capacity: "4 guests · 3 partners",
    image: "/images/image_4.png",
    imageAlt: "Tapu Village Cliffside Suites overlooking Ula'ula volcanic coast",
  },
  {
    id: "poni",
    islandLabel: "Poni Island · Seafolk Cove",
    islandShortLabel: "Poni",
    name: "Poni Breaker Overwater Villas",
    pricePerNight: "$380 / night",
    priceShort: "$380/nt",
    description:
      "Handcrafted Seafolk timber villas suspended above a living Corsola reef, with private Mantine Surf launches at dawn.",
    shortDescription:
      "Seafolk timber villas above a living Corsola reef with dawn Mantine Surf launches.",
    capacity: "2 guests · 2 partners",
    image: "/images/image_5.png",
    imageAlt: "Poni Breaker Overwater Villas above turquoise coral lagoon",
  },
];

export const GETAWAY_PASSES: GetawayPass[] = [
  {
    badge: "4-NIGHT PASS · $980",
    title: "Grand Trial Hop",
    description:
      "Two nights on Melemele and two on Akala with Lapras Paddle ferry crossings between trials.",
    perk: "Includes Charizard Glide luggage drop",
    showOnMobile: true,
  },
  {
    badge: "3-NIGHT PASS · $840",
    title: "Wela & Lanakila Thermal",
    description:
      "Volcanic hot springs on Akala followed by crisp alpine stargazing on Ula'ula's northern ridge.",
    perk: "Includes Komala Spa recovery session",
    showOnMobile: false,
  },
  {
    badge: "5-NIGHT PASS · $1,650",
    title: "Poni Reef & Canyon",
    description:
      "Overwater villa mornings above Seafolk Cove paired with guided Mudsdale treks into Vast Poni Canyon.",
    perk: "Includes private Mantine Surf charter",
    showOnMobile: true,
  },
];

export const RESORT_PERKS: ResortPerk[] = [
  {
    id: "concierge",
    title: "Rotom Concierge",
    description:
      "Instant island weather alerts, ferry schedules, and trial-site wait times synced to your suite.",
    shortDescription:
      "Live ferry schedules and trial-site updates synced to your suite.",
    iconColorClass: "text-light-primary",
  },
  {
    id: "breakfast",
    title: "Malasada Morning Table",
    description:
      "Warm Pinap-glazed malasadas and Poké Pelago berry bowls served on your lanai at sunrise.",
    shortDescription:
      "Warm Pinap-glazed malasadas served on your lanai at sunrise.",
    iconColorClass: "text-light-primary",
  },
  {
    id: "transfers",
    title: "Ride Pokémon Transfers",
    description:
      "Seamless Charizard Glide arrivals and Lapras Paddle island hops included with every booking.",
    shortDescription:
      "Charizard Glide arrivals and Lapras Paddle island hops included.",
    iconColorClass: "text-light-secondary",
  },
];
