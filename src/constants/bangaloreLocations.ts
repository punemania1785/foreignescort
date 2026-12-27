export type BangaloreLocationZone = "central" | "tech" | "north" | "south";

export type BangaloreLocationItem = {
  name: string;
  code: string;
  slug: string;
  zone: BangaloreLocationZone;
  zoneName: string;
  eta: string;
  tag: string;
  hotels: string[];
  isPageActive: boolean;
};

export const BANGALORE_LOCATION_ZONES = [
  { id: "all", label: "All Areas" },
  { id: "central", label: "Central" },
  { id: "tech", label: "Tech Corridor" },
  { id: "north", label: "North" },
  { id: "south", label: "South" },
] as const;

export type BangaloreZoneFilterId = (typeof BANGALORE_LOCATION_ZONES)[number]["id"];

export const BANGALORE_LOCATIONS: BangaloreLocationItem[] = [
  {
    name: "MG Road",
    code: "MG",
    slug: "mg-road-russian-escorts",
    zone: "central",
    zoneName: "Central Bangalore",
    eta: "25-35 min",
    tag: "Luxury retail, business hotels and fine dining along Bangalore's signature boulevard.",
    hotels: ["The Oberoi", "Taj West End", "Vivanta MG Road"],
    isPageActive: true,
  },
  {
    name: "Indiranagar",
    code: "IN",
    slug: "indira-nagar-russian-escorts",
    zone: "central",
    zoneName: "Central Bangalore",
    eta: "25-35 min",
    tag: "Upscale cafes, boutique stays and discreet evening plans in East-Central Bangalore.",
    hotels: ["The Leela Palace", "The Oberoi", "Vivanta by Taj"],
    isPageActive: true,
  },
  {
    name: "Koramangala",
    code: "KOR",
    slug: "koramangala-russian-escorts",
    zone: "central",
    zoneName: "Central Bangalore",
    eta: "20-30 min",
    tag: "Startup hub with premium residences, lounges and late-night hotel outcall.",
    hotels: ["Vivanta by Taj", "Holiday Inn Express", "Treebo Trend"],
    isPageActive: true,
  },
  {
    name: "Jayanagar",
    code: "JYN",
    slug: "jayanagar-russian-escorts",
    zone: "south",
    zoneName: "South Bangalore",
    eta: "30-40 min",
    tag: "Established South Bangalore neighbourhood with quiet lanes and private residences.",
    hotels: ["The Oberoi", "The Leela Palace", "Taj West End"],
    isPageActive: true,
  },
  {
    name: "BTM Layout",
    code: "BTM",
    slug: "bangalore-btm-layout",
    zone: "south",
    zoneName: "South Bangalore",
    eta: "25-35 min",
    tag: "Well-connected South zone between tech corridors and central Bangalore.",
    hotels: ["Bloom Hotel", "FabHotel Prime", "Keys Select"],
    isPageActive: false,
  },
  {
    name: "Whitefield",
    code: "WF",
    slug: "whitefield-russian-escorts",
    zone: "tech",
    zoneName: "Tech Corridor",
    eta: "35-50 min",
    tag: "IT parks, international business hotels and executive-suite outcall.",
    hotels: ["Sheraton Whitefield", "Marriott Whitefield", "Vivanta by Taj"],
    isPageActive: true,
  },
  {
    name: "Marathahalli",
    code: "MAR",
    slug: "marathahalli-russian-escorts",
    zone: "tech",
    zoneName: "Tech Corridor",
    eta: "30-45 min",
    tag: "Outer Ring Road access with business hotels and serviced apartments.",
    hotels: ["Marriott", "Radisson Blu", "Novotel"],
    isPageActive: true,
  },
  {
    name: "Bellandur",
    code: "BEL",
    slug: "bangalore-bellandur",
    zone: "tech",
    zoneName: "Tech Corridor",
    eta: "30-45 min",
    tag: "ORR tech belt with lake-side residences and corporate guest stays.",
    hotels: ["Svenska Design Hotel", "Bloom Hotel ORR", "Feathers Tech Park"],
    isPageActive: false,
  },
  {
    name: "HSR Layout",
    code: "HSR",
    slug: "russian-escorts-hsr-layout",
    zone: "tech",
    zoneName: "Tech Corridor",
    eta: "25-35 min",
    tag: "Young professional district with cafes, co-living and boutique hotels.",
    hotels: ["Bloom Hotel HSR", "Lemon Tree", "Treebo Trend"],
    isPageActive: true,
  },
  {
    name: "Electronic City",
    code: "EC",
    slug: "bangalore-electronic-city",
    zone: "tech",
    zoneName: "Tech Corridor",
    eta: "40-55 min",
    tag: "South Bangalore tech campus zone with business-travel outcall support.",
    hotels: ["Radha Regent", "Fortune Park", "Goldfinch"],
    isPageActive: false,
  },
  {
    name: "Hebbal",
    code: "HEB",
    slug: "bangalore-hebbal",
    zone: "north",
    zoneName: "North Bangalore",
    eta: "30-40 min",
    tag: "North corridor with flyover access to airport road and upscale stays.",
    hotels: ["Royal Orchid Central", "Howard Johnson", "Courtyard by Marriott"],
    isPageActive: false,
  },
  {
    name: "Bangalore Airport",
    code: "BLR",
    slug: "taj-bangalore-nearby-escorts",
    zone: "north",
    zoneName: "Airport Vicinity",
    eta: "45-60 min",
    tag: "Escorts near Kempegowda International Airport — ideal for layovers and transit stays.",
    hotels: ["Taj Bangalore", "Fairfield by Marriott", "Holiday Inn Express"],
    isPageActive: true,
  },
];
