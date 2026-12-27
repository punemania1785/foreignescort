/** One primary SEO keyword phrase per routable page (pink emphasis, no link). */
export const PAGE_SEO_KEYWORD: Record<string, string> = {
  "/": "Foreign escorts in Chennai",
  "russian-escorts-in-bangalore": "Russian escorts in Bangalore",
  "russian-escorts-in-pune": "VIP escorts in Pune",

  "whitefield-russian-escorts": "Russian escorts in Whitefield",
  "russian-escorts-hsr-layout": "Overnight foreign escorts Bangalore",
  "koramangala-russian-escorts": "VIP escorts in Koramangala",
  "mg-road-russian-escorts": "Foreign escorts in MG Road Bangalore",
  "indira-nagar-russian-escorts": "Independent escorts in Indiranagar",
  "jayanagar-russian-escorts": "Foreign models escorts Bangalore",
  "marathahalli-russian-escorts": "Escorts near ITPL Bangalore",
  "taj-bangalore-nearby-escorts": "Escorts near Taj Bangalore Airport",

  "t-nagar-russian-escorts": "Top Russian escorts Chennai",
  "anna-nagar-russian-escorts": "Foreign escorts in Chennai",
  "omr-russian-escorts": "Independent foreign escorts India",
  "sholinganallur-russian-escorts": "Russian escorts in India",
  "guduvanchery-russian-escorts": "Real foreign escorts India",
  "nungambakkam-russian-escorts": "Foreign companions in Nungambakkam Chennai",
  "adyar-russian-escorts": "Elite international companions",
  "ecr-russian-escorts": "Russian escorts in ECR",
  "mahabalipuram-russian-escorts": "Luxury escorts for business travellers",
  "velachery-russian-escorts": "Russian escorts in Velachery",
  "mylapore-russian-escorts": "Asian escorts near me",
  "besant-nagar-russian-escorts": "GFE (Girlfriend Experience) foreign escorts",
  "alwarpet-russian-escorts": "Discreet VIP escort service",
  "guindy-russian-escorts": "Verified foreign escorts near airport",
  "porur-russian-escorts": "High-class escorts near me",

  "the-park-hotel-nearby-escorts": "Foreign escorts for hotel outcall",
  "ramada-egmore-nearby-escorts": "Dinner date escorts Chennai",
  "taj-coromandel-nearby-escorts": "Foreign companions in Nungambakkam Chennai",
  "taj-club-house-nearby-escorts": "Top Russian escorts Chennai",
  "the-leela-palace-nearby-escorts": "Ukrainian escorts in Chennai",
  "crown-plaza-nearby-escorts": "escorts near Crowne Plaza Chennai",
  "hotel-savera-nearby-escorts": "escorts near Hotel Savera",
  "hyatt-regency-nearby-escorts": "Verified foreign escorts website",
  "hablis-nearby-escorts": "Foreign escorts in Chennai",
  "marriott-courtyard-nearby-escorts": "Luxury escorts for business travellers",
  "ibis-city-centre-nearby-escorts": "Foreign escorts near me price",
  "holiday-inn-express-nearby-escorts": "escorts near Holiday Inn Express Guindy",
};

/** Resolve keyword for a slug (hotel duplicate slug handled in hotels.ts if needed). */
export function getPageSeoKeyword(slug: string): string | undefined {
  const key = slug.replace(/^\/+/, "").toLowerCase();
  return PAGE_SEO_KEYWORD[key] ?? PAGE_SEO_KEYWORD[`/${key}`];
}

/** Homepage: one keyword per major section (keys = section id). */
export const HOMEPAGE_SECTION_SEO_KEYWORD: Record<string, string> = {
  heroIntroLead: "Foreign escorts in Chennai",
  heroIntroSecond: "Elite international companions",
  about: "Russian escorts in India",
  introText: "Independent foreign escorts India",
  russianGuide: "Russian escorts in Chennai",
  highProfile: "Real foreign escorts India",
  curvaceous: "Ukrainian escorts in Chennai",
  russianDream: "Dinner date escorts Chennai",
  premiumChoosing: "High-class escorts near me",
  premiumBrowse: "Verified foreign escorts website",
  premiumDiscreet: "Discreet VIP escort service",
  premiumVip: "VIP escorts in Chennai",
  premiumPrivacy: "Discreet foreign escorts Chennai",
  premiumModel: "Foreign escorts in Chennai",
  premiumPersonalised: "GFE (Girlfriend Experience) foreign escorts",
  premiumExperience: "Foreign escorts in Chennai",
  experience: "Asian escorts near me",
  philosophy: "Discreet VIP escort service",
  cityBangalore: "Russian escorts in Bangalore",
  cityChennai: "Foreign escorts in Chennai",
  cityPune: "Hotel outcall escorts in Koregaon Park Pune",
  escortBenefits: "Independent foreign escorts India",
  rates: "Foreign escorts near me price",
  safety: "Verified foreign escorts website",
  servicesCol0: "Foreign escorts for hotel outcall",
  runway: "Luxury escorts for business travellers",
  faq0: "Foreign escorts in Chennai",
  whyChoose0: "Luxury escorts for business travellers",
};

export const ABOUT_PAGE_SEO_KEYWORD = "Foreign escorts in Chennai";
export const WHY_CHOOSE_PAGE_SEO_KEYWORD = "Verified foreign escorts";