/** SEO meta copy for all pages except homepage (__root__). */

export type PageMeta = {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
};

export const HOME_PAGE_META: PageMeta = {
  title: "Foreign Escorts in Chennai, Bangalore & Pune | VIP Escorts",
  description:
    "Chennai's most exclusive agency for Russian & foreign escorts. Verified VIP models, absolute discretion, and luxury hotel outcall. Explore our elite roster today.",
  keywords:
    "foreign escorts Chennai, Russian escorts Bangalore, VIP escorts Pune, hotel outcall India, verified foreign escorts",
  ogTitle: "Foreign Escorts in Chennai, Bangalore & Pune | VIP Escorts",
};

export const ABOUT_PAGE_META: PageMeta = {
  title: "About Us | Premium Foreign Escorts — Chennai, Bangalore & Pune",
  description:
    "Foreign Escorts is a private concierge for verified Russian, European and Latin companions. Real photos, clear rates, zero paper trail — hotel outcall across three cities.",
  keywords:
    "about foreign escorts, verified escorts agency, Russian escorts Chennai, Bangalore escort desk, Pune companions",
};

export const BLOG_INDEX_PAGE_META: PageMeta = {
  title: "Escort Blog | Hotel Guides & Booking Advice",
  description:
    "Straight talk on hiring Russian escorts in Chennai, which 5-stars welcome discreet guests, and how to book same-night outcall without stress — guides from our VIP desk.",
  ogTitle: "Foreign Escorts Journal | Luxury Companionship & Hotel Guides",
  keywords:
    "escort blog Chennai, Russian escort guides, 5 star hotel escorts, Bangalore escort tips, Pune VIP booking",
};

export const BANGALORE_CITY_PAGE_META: PageMeta = {
  title: "Russian Escorts Bangalore | 24/7 Outcall & Elite Companions",
  description:
    "Book stunning Russian and foreign escorts in Bangalore tonight — MG Road lounges, Indiranagar apartments or your hotel suite. Verified faces, flexible hours, total discretion.",
  keywords:
    "Russian escorts Bangalore, foreign escorts Bangalore, hotel outcall Bangalore, VIP escorts Bangalore",
};

export const PUNE_CITY_PAGE_META: PageMeta = {
  title: "Russian Escorts Pune | Hinjewadi, KP & Luxury Hotel Outcall",
  description:
    "Pune's go-to desk for Russian and international escorts — perfect for Hinjewadi tech stays, Koregaon Park dinners or a private night in Baner. WhatsApp booking, no advance drama.",
  keywords:
    "Russian escorts Pune, Koregaon Park escorts, Hinjewadi escorts, foreign companions Pune",
};

/** Per-area Chennai escort landing pages (slug → meta). */
export const CHENNAI_AREA_PAGE_META: Record<string, PageMeta> = {
  "t-nagar-russian-escorts": {
    title: "Top Russian Escorts in T Nagar | 24/7 Verified Outcalls",
    description:
      "Hire high-class Russian escorts in T Nagar Chennai. Instant booking, complete privacy, and elite independent models near Pondy Bazaar & T Nagar.",
    keywords: "T Nagar escorts, Russian escorts T Nagar, escorts near Pondy Bazaar, Chennai hotel outcall",
  },
  "anna-nagar-russian-escorts": {
    title: "Meet Russian Escorts in Anna Nagar, Chennai | Foreign Escort",
    description:
      "Looking for Russian escorts in Anna Nagar, Chennai? Explore local profiles, browse available listings, and find companionship options that match your preferences",
    keywords: "Anna Nagar escorts, foreign escorts Anna Nagar, Russian girls Anna Nagar",
  },
  "adyar-russian-escorts": {
    title: "Adyar Escorts | Foreign Models Near Leela & Bay-Side Hotels",
    description:
      "Adyar escorts who match the neighbourhood's polish — sea-facing hotels, fine dining and intimate suite time with Russian beauties handpicked for conversation and chemistry.",
    keywords: "Adyar escorts, Russian escorts Adyar, escorts near Leela Palace Chennai",
  },
  "nungambakkam-russian-escorts": {
    title: "Russian Escorts Nungambakkam, Chennai | Explore Profiles",
    description:
      "Explore Russian escort profiles in Nungambakkam, Chennai, and discover companionship options for relaxed evenings, special occasions, and memorable moments.",
    keywords:
      "Russian Escorts in Nungambakkam, Russian escorts Chennai, Nungambakkam escort listings, hotels in Nungambakkam, romantic dining Chennai",
  },
  "omr-russian-escorts": {
    title: "Russian Escorts OMR Chennai | VIP Hotel Outcall",
    description:
      "Hire high-class Russian escorts in OMR Chennai. Fast booking, complete privacy, and elite independent models near Perungudi, Sholinganallur & OMR.",
    keywords: "OMR escorts, Russian escorts OMR, IT corridor escorts Chennai, Sholinganallur escorts",
  },
  "sholinganallur-russian-escorts": {
    title: "Russian Escorts in Sholinganallur, Chennai | Foreign Escort",
    description:
      "Explore Russian escort profiles in Sholinganallur, Chennai. Browse listings, discover companionship options near OMR, and review profiles to find a suitable match.",
    keywords:
      "Russian escorts in Sholinganallur, Russian escort services in Chennai, Russian companions in Sholinganallur, Chennai escort listings, Russian escort profiles near OMR, premium companionship in Chennai, romantic companionship in Sholinganallur, Russian escorts near OMR",
  },
  "guduvanchery-russian-escorts": {
    title: "Russian Escorts in Guduvanchery, Chennai | Foreign Escort",
    description:
      "Browse Russian escort profiles in Guduvanchery, Chennai. Explore companionship listings, luxury stays and dining near GST Road, nearby suburbs, and practical local guidance.",
    keywords:
      "Russian escorts in Guduvanchery Chennai, Russian companions in Guduvanchery, Russian escort profiles near GST Road, Russian escorts near southern Chennai, premium companionship Guduvanchery, luxury hotels near Guduvanchery, romantic restaurants Guduvanchery, dinner companionship Chennai, Russian escorts Sriperumbudur, Russian escorts Vandalur, Chennai escort listings",
  },
  "ecr-russian-escorts": {
    title: "Russian Escorts in ECR Chennai | Hotels & Local Guide",
    description:
      "Explore Russian escorts in ECR, Chennai, and discover nearby hotels, resorts, and popular local areas for a convenient visit",
    keywords: "ECR escorts, Russian escorts ECR, beach escorts Chennai, weekend companion ECR",
  },
  "mahabalipuram-russian-escorts": {
    title: "Russian Escorts in Mahabalipuram | Elegant Companionship",
    description:
      "Discover Russian companion profiles in Mahabalipuram, Chennai. Explore refined companionship options, luxury beach resorts, and elegant coastal experiences.",
    keywords:
      "Russian Escorts in Mahabalipuram, Russian companions in Mahabalipuram, luxury beach resorts Mahabalipuram, romantic companionship near Chennai",
  },
  "velachery-russian-escorts": {
    title: "Russian Escorts in Velachery Chennai | Premium Companions",
    description:
      "Explore Russian escorts in Velachery, Chennai. Browse profiles, discover nearby hotels, and explore local dining and escort options for a memorable visit.",
    keywords: "Velachery escorts, Russian escorts Velachery, Westin Velachery companion, Phoenix Marketcity escorts Chennai",
  },
  "porur-russian-escorts": {
    title: "Porur Escorts | Russian Outcall West Chennai & Bypass Stays",
    description:
      "Porur and western corridor guests — book elegant foreign escorts for airport-adjacent hotels, highway stopovers and private flats with a concierge that knows the shortcuts.",
    keywords: "Porur escorts, Russian escorts Porur, west Chennai escort service",
  },
  "mylapore-russian-escorts": {
    title: "Mylapore Escorts | Cultured Russian Companions Central Chennai",
    description:
      "Classic Mylapore evenings with sophisticated Russian escorts — temple-side hotels, Carnatic concert dates or a slow night in a heritage neighbourhood suite.",
    keywords: "Mylapore escorts, Russian escorts Mylapore, central Chennai companions",
  },
  "besant-nagar-russian-escorts": {
    title: "Besant Nagar Escorts | Russian Companions by Elliot's Beach",
    description:
      "Foreign escorts in Besant Nagar for café dates, beach walks and discreet hotel outcall near Elliot's Beach.",
    keywords: "Besant Nagar escorts, Russian escorts Besant Nagar, beach escorts Chennai",
  },
  "guindy-russian-escorts": {
    title: "Guindy Escorts | Business-District Russian Hotel Companions",
    description:
      "Guindy and trade-fair guests can book Russian escorts for convention hotels, late meetings and discreet stays near IIT, Race Course and Guindy National Park.",
    keywords: "Guindy escorts, Russian escorts Guindy, escorts near Chennai trade centre",
  },
  "alwarpet-russian-escorts": {
    title: "Alwarpet Escorts | Exclusive Russian Outcall in Quiet Chennai",
    description:
      "Discreet foreign escorts in Alwarpet for boutique hotels, private residences and dinner dates. Clear rates and WhatsApp booking.",
    keywords: "Alwarpet escorts, Russian escorts Alwarpet, discreet escorts Chennai",
  },
};

/** Hotel-nearby escort landing pages (slug → meta). */
export const HOTEL_PAGE_META: Record<string, PageMeta> = {
  "the-park-hotel-nearby-escorts": {
    title: "The Park Chennai Escorts | Russian Companions in Nungambakkam",
    description:
      "Book verified Russian escorts near The Park Chennai with discreet hotel coordination, clear rates and flexible packages.",
    keywords: "The Park Chennai escorts, escorts near Park Hotel, Nungambakkam Russian escorts",
  },
  "ramada-egmore-nearby-escorts": {
    title: "Ramada Egmore Escorts | Foreign Companions for Railway-Area Stays",
    description:
      "Ramada Egmore guests can book foreign escorts for transit stays, Egmore evenings and discreet hotel outcall. Fast WhatsApp quotes.",
    keywords: "Ramada Egmore escorts, escorts near Egmore, Chennai railway hotel escorts",
  },
  "taj-coromandel-nearby-escorts": {
    title: "Taj Coromandel Escorts | High-Society Russian Hotel Companions",
    description:
      "Book elite Russian escorts near Taj Coromandel for dinners, hotel outcall and discreet five-star stays in Nungambakkam.",
    keywords: "Taj Coromandel escorts, escorts near Taj Coromandel, Nungambakkam VIP escorts",
  },
  "taj-club-house-nearby-escorts": {
    title: "Taj Club House Escorts | Russian Outcall on Mount Road Chennai",
    description:
      "Mount Road power lunches by day, Russian escorts by night — discreet bookings for Taj Club House with flexible timing around your central Chennai calendar.",
    keywords: "Taj Club House escorts, Mount Road escorts Chennai, hotel escorts central Chennai",
  },
  "the-leela-palace-nearby-escorts": {
    title: "Leela Palace Chennai Escorts | MRC Nagar Hotel Outcall",
    description:
      "Book a verified companion near The Leela Palace Chennai in MRC Nagar, Adyar. Discreet hotel outcall, clear rates and WhatsApp booking.",
    keywords: "Leela Palace Chennai escorts, Adyar Russian escorts, sea view hotel escorts",
  },
  "crown-plaza-nearby-escorts": {
    title: "Crowne Plaza Guindy Escorts | Companions for Corporate Stays",
    description:
      "Book a discreet companion near Crowne Plaza Chennai in Guindy. Flexible timing for conference schedules, dinner dates and hotel outcall.",
    keywords: "Crowne Plaza Chennai escorts, Guindy escorts, escorts near IIT Madras hotels",
  },
  "hotel-savera-nearby-escorts": {
    title: "Hotel Savera Escorts | Mylapore Russian Companions On Call",
    description:
      "Book Mylapore Russian escorts near Hotel Savera for dinner dates, hotel outcall and discreet central Chennai evenings.",
    keywords: "Hotel Savera escorts, Mylapore escorts, escorts near Savera Chennai",
  },
  "hyatt-regency-nearby-escorts": {
    title: "Hyatt Regency Chennai Escorts | Teynampet Russian Outcall",
    description:
      "Book Russian and European escorts near Hyatt Regency Teynampet for dinner dates, hotel outcall and overnight stays.",
    keywords: "Hyatt Regency Chennai escorts, Teynampet Russian escorts, 5 star escorts Chennai",
  },
  "hablis-nearby-escorts": {
    title: "Hablis Chennai Escorts | Airport-Close Russian Companions",
    description:
      "Hablis guests can book Russian escorts near the airport corridor for short layovers, Guindy stays and discreet hotel outcall.",
    keywords: "Hablis Chennai escorts, airport escorts Chennai, Guindy hotel companions",
  },
  "marriott-courtyard-nearby-escorts": {
    title: "Marriott Courtyard Escorts | Russian Companions Teynampet",
    description:
      "Book foreign escorts near Marriott Courtyard Chennai for business stays, dinner dates and discreet Teynampet hotel outcall.",
    keywords: "Marriott Courtyard Chennai escorts, Teynampet escorts, business hotel escorts",
  },
  "ibis-city-centre-nearby-escorts": {
    title: "Ibis City Centre Escorts | Royapettah Russian Companions",
    description:
      "Book Russian escorts near Ibis City Centre for Royapettah stays, dinner dates and discreet hotel outcall.",
    keywords: "Ibis City Centre escorts, Royapettah escorts, hotel outcall Chennai",
  },
  "holiday-inn-express-nearby-escorts": {
    title: "Holiday Inn Express Escorts | Guindy Russian Hotel Outcall",
    description:
      "Book Russian escorts near Holiday Inn Express Guindy for short stays, on-time arrival and discreet hotel outcall.",
    keywords: "Holiday Inn Express Chennai escorts, Guindy quick escorts, short stay companions",
  },
  "taj-bangalore-nearby-escorts": {
    title: "VIP Escorts Near Taj Bangalore Airport | Independent & Agency",
    description:
      "Connect with high-class escorts near Taj Bangalore Airport. Top-rated companions for transit stays and hotel outcalls near Kempegowda Airport.",
    keywords: "Taj Bangalore escorts, airport escorts Bangalore, Kempegowda hotel escorts",
  },
};
