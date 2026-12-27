import { Building2, Clock, Globe, MapPin, Phone, Star } from "lucide-react";
import hotelH1 from "@/assets/hotels/h1.jpg";
import hotelH2 from "@/assets/hotels/h2.jpg";
import hotelH3 from "@/assets/hotels/h3.jpg";
import hotelH4 from "@/assets/hotels/h4.jpg";
import hotelH5 from "@/assets/hotels/h5.jpg";
import { escortsRosterImagesForArea } from "@/constants/escortsProfileRoster";
import { HSR_LAYOUT_PAGE_IMAGES } from "@/constants/profileImages";
import type { CityAreaImage, CityAreaPageConfig } from "./types";
import {
  buildAreaIntroRich,
  buildCoverageHubRich,
  buildSamePageSectionRich,
  buildServicesHighlightRich,
} from "./bangaloreAreaSeoRich";

const HSR_SLUG = "russian-escorts-hsr-layout";
const KORAMANGALA_SLUG = "koramangala-russian-escorts";
const MARATHAHALLI_SLUG = "marathahalli-russian-escorts";

const hsrSections = HSR_LAYOUT_PAGE_IMAGES.sections;

function sectionPhoto(sections: CityAreaImage[], index: number) {
  const item = sections[index];
  return { image: item.src, imageAlt: item.alt };
}

export const HSR_LAYOUT_AREA_PAGE: CityAreaPageConfig = {
  slug: HSR_SLUG,
  city: "Bangalore",
  areaName: "HSR Layout",
  areaShortName: "HSR Layout",
  parentHubSlug: "russian-escorts-in-bangalore",
  parentHubLabel: "Bangalore",
  pageClass: "city-area-page--hsr-layout",
  hideIntroHubFooter: true,
  heroImage: HSR_LAYOUT_PAGE_IMAGES.hero.src,
  heroImageAlt: HSR_LAYOUT_PAGE_IMAGES.hero.alt,
  rosterImages: escortsRosterImagesForArea("HSR Layout"),
  profilesAfterIntro: true,
  profilesSection: {
    title: "Explore Russian Escort Profiles in HSR Layout",
    subtitle: "Available Profiles",
    intro:
      "Explore the Russian escort profiles listed for HSR Layout, Bengaluru, and review each listing to learn more about the information provided. Visitors should review the available details carefully and communicate respectfully. Listing information and availability may change, so confirm relevant details directly through the contact method provided.",
  },
  heroEyebrow: "HSR Layout · Southeast Bengaluru",
  heroTitle: "Russian Escorts in HSR Layout, Bengaluru",
  heroIntro:
    "HSR Layout is a well-connected residential and commercial area in southeastern Bengaluru. Browse Russian escort profiles associated with HSR Layout, then use this guide for neighbourhood context — parks, dining, hotels, nearby localities, and transport.",
  introTitle: "Why Choose HSR Layout for Russian Escort Services?",
  introCentered: true,
  introBody: [],
  introRich: buildAreaIntroRich(
    "HSR Layout",
    "HSR Layout is a well-connected residential and commercial neighbourhood in southeast Bengaluru — modern apartments, cafés, and road links to Koramangala, BTM, and Bellandur. For location-specific listings and discreet outcall, our ",
    "Browse Russian escorts HSR Layout, female escorts, and neighbourhood context on this guide — then confirm availability directly with the desk.",
  ),
  guideBlocksAfterTitle: "Discover HSR Layout and Its Neighbourhood",
  diningGuide: {
    title: "Restaurants and Cafés in HSR Layout",
    intro:
      "HSR Layout has a varied dining scene, ranging from casual breakfast spots to speciality cafés and relaxed dinner venues. The main roads around the different sectors are good places to discover local food and coffee before or after reviewing Russian escort profiles in HSR Layout.",
    placesLayout: "list",
    placesTitle: "Cafés & restaurants to explore",
    image: hsrSections[3]?.src,
    closing: "Check current menus, opening hours, and availability before visiting.",
    places: [
      {
        name: "Silaa The Garden Cafe HSR Layout",
        tagline: "Vegetarian · garden café",
        image: hsrSections[3]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=Silaa+The+Garden+Cafe+HSR+Layout",
        websiteLinkLabel: "Silaa on Google Maps",
        description:
          "A vegetarian garden-style café known for its relaxed ambience and music events—well suited to unhurried brunches and evening catch-ups in HSR.",
      },
      {
        name: "Go Native HSR",
        tagline: "Contemporary · vegetarian",
        image: hsrSections[4]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=Go+Native+HSR+Layout",
        websiteLinkLabel: "Go Native on Google Maps",
        description:
          "A vegetarian restaurant offering contemporary meals in a spacious setting—compare the menu and reservations before you visit.",
      },
      {
        name: "Tribes Coffee",
        tagline: "Speciality coffee · Sector 3",
        image: hsrSections[5]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=Tribes+Coffee+HSR+Layout",
        websiteLinkLabel: "Tribes Coffee on Google Maps",
        description:
          "A speciality coffee destination in Sector 3—ideal for a quiet afternoon or a low-key meet before evening plans.",
      },
      {
        name: "Marseli — Cafe & Patisserie",
        tagline: "Patisserie · coffee",
        image: hsrSections[2]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=Marseli+Cafe+HSR+Layout",
        websiteLinkLabel: "Marseli on Google Maps",
        description:
          "A café and patisserie offering coffee, baked goods, and café-style meals—confirm hours on their social channels before you go.",
      },
    ],
  },
  hotels: {
    layout: "showcaseOnMd",
    introEyebrow: "Where to stay",
    title: "Hotels and Accommodation Near HSR Layout",
    image: hsrSections[4]?.src ?? hotelH5,
    paragraphs: [
      "Visitors to Bengaluru can find hotels and serviced accommodation in and around HSR Layout, making the area a practical option for short visits and business trips across southeastern Bengaluru.",
      "Sector 3, Club Road, and the wider HSR corridor offer contemporary stays within reach of cafés, supermarkets, and Outer Ring Road connections. Before booking, check room categories, identification requirements, and guest policies directly with each property.",
      "If another adult will visit your room, confirm visitor registration rules in advance. Hotel reservations are separate from any companionship listing, and all guests must follow the property's terms.",
    ],
    areasTitle: "Popular stay corridors in HSR Layout",
    areas: [
      {
        name: "Sector 3 & Agara Lake fringe",
        description: "Contemporary hotels and residences close to Agara Lake, cafés, and main sector roads.",
      },
      {
        name: "Club Road & central HSR",
        description: "Boutique stays and serviced apartments along one of the layout's busiest dining strips.",
      },
      {
        name: "Outer Ring Road access",
        description: "Practical for Bellandur and Sarjapur Road commutes—allow extra time for peak-hour traffic.",
      },
      {
        name: "Koramangala fringe",
        description: "Nearby dining and nightlife within a short drive for visitors comparing South Bengaluru bases.",
      },
    ],
    featuredTitle: "Hotels to compare in HSR Layout",
    featuredHotels: [
      {
        name: "Bloom Hotel - HSR Layout Sector 3",
        tagline: "Contemporary · Sector 3",
        categoryBadge: "BOUTIQUE · HSR",
        rating: 4.4,
        amenityPills: ["Wi‑Fi", "AC", "Desk"],
        image: hotelH1,
        description:
          "A contemporary stay option in Sector 3—confirm location, room availability, rates, and guest policies directly with the property before booking.",
        address: "HSR Layout Sector 3, Bengaluru",
      },
      {
        name: "Bloom Hotel - HSR Layout Club Road",
        tagline: "Club Road corridor",
        categoryBadge: "BOUTIQUE · HSR",
        rating: 4.3,
        amenityPills: ["Wi‑Fi", "Parking", "Dining nearby"],
        image: hotelH2,
        description:
          "Another Bloom property serving the HSR corridor—review check-in rules and visitor policies on official channels if you plan to receive a guest.",
        address: "Club Road, HSR Layout, Bengaluru",
      },
      {
        name: "S By Z Hotels, HSR",
        tagline: "Boutique · HSR sectors",
        categoryBadge: "BOUTIQUE · STAY",
        rating: 4.2,
        amenityPills: ["Stylish rooms", "Cafés nearby"],
        image: hotelH3,
        description:
          "A boutique-style option in the HSR area—compare amenities, location within the layout, and current rates before you reserve.",
        address: "HSR Layout, Bengaluru",
      },
      {
        name: "FabHotel Prime HSR Layout",
        tagline: "Business-friendly · sectors",
        categoryBadge: "BUDGET · BUSINESS",
        rating: 4.1,
        amenityPills: ["Wi‑Fi", "Breakfast", "ORR access"],
        image: hotelH4,
        description:
          "A practical business-travel option within the HSR sectors—verify room type, parking, and guest registration on the brand site.",
        address: "HSR Layout, Bengaluru",
      },
      {
        name: "Treebo Trend HSR Layout",
        tagline: "Mid-range · South Bengaluru",
        categoryBadge: "MID-RANGE · STAY",
        rating: 4.0,
        amenityPills: ["AC", "Housekeeping", "App taxis"],
        image: hotelH5,
        description:
          "Mid-range rooms suited to short Bengaluru visits—compare official rates and cancellation terms before confirming.",
        address: "Near HSR Layout sectors, Bengaluru",
      },
    ],
    closingNote:
      "These are accommodation options to research, not endorsements of any particular guest arrangement. Confirm reservations, guest registration requirements, and visitor policies directly with each property.",
    extraBlock: {
      title: "Plan a comfortable HSR Layout stay",
      paragraphs: [
        "Whether you are browsing Russian escort profiles in HSR Layout or coordinating a café date in Sector 3, choosing a hotel with clear guest policies helps avoid last-minute surprises.",
        "Share your preferred sector and timing with our desk so we can align practical details before you travel.",
      ],
    },
  },
  placesGuide: {
    title: "Places to Visit Around HSR Layout",
    intro:
      "HSR Layout balances urban convenience with recognisable outdoor spaces and neighbourhood parks spread across its seven sectors. For visitors exploring Russian escorts in HSR Layout, these stops can add a relaxed break between meetings, dining, or evening plans in South Bengaluru.",
    placesLayout: "list",
    placesTitle: "Parks, lakes & green spaces",
    image: hsrSections[2]?.src,
    places: [
      {
        name: "Agara Lake",
        tagline: "Outdoor · walking paths",
        image: hsrSections[2]?.src,
        websiteUrl: "https://en.wikipedia.org/wiki/Agara_Lake",
        websiteLinkLabel: "Agara Lake overview",
        description:
          "Agara Lake is one of the area's recognisable outdoor spaces. Its walking paths and natural surroundings make it a popular spot for morning walks, jogging, birdwatching, and enjoying a quieter side of Bengaluru.",
      },
      {
        name: "HSR sector parks",
        tagline: "Neighbourhood · green breaks",
        image: hsrSections[3]?.src,
        description:
          "HSR Layout has several neighbourhood parks spread across its seven sectors. These green spaces provide places to walk, exercise, or take a break from busy commercial streets. Check local park timings before planning a visit.",
      },
    ],
  },
  nearbyGuide: {
    title: "Nearby Locations Worth Exploring",
    intro:
      "These surrounding areas provide useful options for people who want to explore beyond HSR Layout. Travel time varies depending on the destination and traffic conditions.",
    introRich: [
      { text: "For ORR tech-belt outcall, see " },
      { text: "Marathahalli Russian escorts", emphasis: true },
      { text: " on our Bangalore location guides." },
    ],
    placesLayout: "list",
    placesTitle: "South Bengaluru localities",
    image: hsrSections[5]?.src,
    places: [
      {
        name: "Koramangala",
        tagline: "Cafés · nightlife",
        image: hsrSections[1]?.src,
        websiteUrl: `/${KORAMANGALA_SLUG}`,
        websiteLinkLabel: "Koramangala area guide",
        description:
          "Koramangala is known for its cafés, restaurants, shopping, and lively social scene. It offers additional dining and entertainment options within the wider South Bengaluru area.",
      },
      {
        name: "BTM Layout",
        tagline: "Local eateries · residential",
        image: hsrSections[5]?.src,
        description:
          "BTM Layout features local eateries, shops, and residential streets. It is another useful nearby locality for visitors exploring the southern part of the city.",
      },
      {
        name: "Bellandur",
        tagline: "ORR · tech corridor",
        image: hsrSections[4]?.src,
        description:
          "Bellandur is associated with Bengaluru's technology and business corridor, with office campuses, restaurants, and accommodation serving professionals and travellers.",
      },
      {
        name: "Sarjapur Road",
        tagline: "Residential · commercial",
        image: hsrSections[6]?.src,
        description:
          "Sarjapur Road connects residential communities, commercial developments, restaurants, and business hubs across southeastern Bengaluru.",
      },
    ],
  },
  localGuideTopics: {
    title: "Best Local Guide Topics for HSR Layout",
    intro:
      "Use this HSR Layout local guide to plan outdoor breaks, food streets, shopping runs, sector-by-sector orientation, transport, stays, nearby day trips, and relaxed weekend ideas across southeastern Bengaluru.",
    placesLayout: "list",
    placesTitle: "Eight topics to explore",
    image: hsrSections[2]?.src,
    closing: "Check current opening hours, event schedules, and guest policies before you travel.",
    places: [
      {
        name: "Places to Visit in HSR Layout",
        tagline: "Outdoor · walking trails",
        image: hsrSections[2]?.src,
        websiteUrl: "https://en.wikipedia.org/wiki/Agara_Lake",
        websiteLinkLabel: "Agara Lake overview",
        description:
          "Cover Agara Lake, neighbourhood parks, walking trails, and outdoor spaces for visitors who want a relaxing break—ideal when researching places to visit in HSR Layout as part of a wider HSR Layout local guide.",
      },
      {
        name: "Best Cafés and Food Streets in HSR Layout",
        tagline: "Café · lunch & dinner",
        image: hsrSections[3]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=restaurants+HSR+Layout+Bengaluru",
        websiteLinkLabel: "HSR dining on Google Maps",
        description:
          "Introduce 27th Main Road, 14th Main Road, and the 17th and 18th Cross Road area, with options for coffee, breakfast, and casual dining—a practical HSR Layout food guide for the best cafés in HSR Layout.",
      },
      {
        name: "Shopping and Local Markets Near HSR Layout",
        tagline: "Retail · everyday essentials",
        image: hsrSections[5]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=shopping+27th+Main+HSR+Layout",
        websiteLinkLabel: "HSR shopping on Google Maps",
        description:
          "Write about shopping along 27th Main Road, everyday essentials, boutiques, and nearby retail areas—helpful for shopping in HSR Layout and finding shops near HSR Layout Bengaluru.",
      },
      {
        name: "A Guide to HSR Layout's Seven Sectors",
        tagline: "Residential · commercial grid",
        image: hsrSections[1]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=HSR+Layout+Sector+1+Bengaluru",
        websiteLinkLabel: "HSR sectors on Maps",
        description:
          "Explain the differences between the sectors, including commercial streets, quieter residential areas, parks, and popular dining spots. HSR Layout follows a planned grid across seven sectors—your HSR Layout sectors guide from Sector 1 to 7.",
      },
      {
        name: "Getting Around HSR Layout",
        tagline: "Transport · connectivity",
        image: hsrSections[6]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=Silk+Board+junction+Bengaluru",
        websiteLinkLabel: "Silk Board · ORR access",
        description:
          "Include local transport, auto-rickshaws, bus connections, major roads, and access to nearby neighbourhoods such as Koramangala, BTM Layout, and Bellandur—essentials for how to reach HSR Layout and transport in HSR Layout Bengaluru.",
      },
      {
        name: "Hotels and Accommodation in HSR Layout",
        tagline: "Business hotels · serviced apartments",
        image: hotelH4,
        websiteUrl: "#location-hotels",
        websiteLinkLabel: "Hotels on this guide",
        description:
          "Help visitors understand local accommodation options, from business hotels to serviced apartments, and remind them to check guest policies before booking—covering hotels in HSR Layout and accommodation near HSR Layout.",
      },
      {
        name: "Nearby Areas to Explore from HSR Layout",
        tagline: "South Bengaluru · day trips",
        image: hsrSections[4]?.src,
        websiteUrl: "#location-nearby",
        websiteLinkLabel: "Nearby area cards",
        description:
          "Short introductions to Koramangala, BTM Layout, Bellandur, Sarjapur Road, and Electronic City, highlighting what each area is known for—places near HSR Layout and nearby areas in South Bengaluru.",
      },
      {
        name: "Evening Activities and Weekend Ideas",
        tagline: "Events · green spaces",
        image: hsrSections[0]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=things+to+do+HSR+Layout+Bengaluru",
        websiteLinkLabel: "HSR weekend ideas on Google Maps",
        description:
          "Café visits, relaxed dinners, creative workshops, local events, and walks around public green spaces make easy evening and weekend plans in HSR Layout—check current schedules before you travel.",
      },
    ],
  },
  sections: [
    {
      variant: "dark",
      eyebrow: "Listings",
      title: "Explore Russian Escort Profiles in HSR Layout",
      body:
        "Explore the Russian escort profiles listed for HSR Layout, Bengaluru, and review each listing to learn more about the information provided. Individual profiles may include descriptions, location details, photographs, and contact information, depending on the listing.",
      bodyRich: buildSamePageSectionRich("HSR Layout", HSR_SLUG),
      ...sectionPhoto(hsrSections, 0),
      leftAside: {
        heading: "HSR Layout booking desk",
        body:
          "Bloom Hotel Sector 3, Club Road stays, and residences across HSR sectors — message us with your preferred time and location on WhatsApp. We help you compare profiles and confirm practical details before you travel.",
        ctaLabel: "Enquire in HSR Layout",
        highlights: [
          { label: "Typical ETA", value: "25–35 min" },
          { label: "Peak demand", value: "7 PM – 1 AM" },
          { label: "Key stays", value: "Bloom · S By Z" },
          { label: "Desk", value: "WhatsApp · 24/7" },
        ],
      },
      subsections: [
        {
          title: "How to explore the listings",
          body:
            "Open a profile, review its details, and use the listed contact method if you need clarification. Read descriptions carefully and communicate respectfully. Listing information and availability may change, so confirm relevant details directly through the contact method provided.",
        },
        {
          title: "Profile information and updates",
          body:
            "Listing details are maintained on an ongoing basis. If something appears inaccurate or outdated, contact the desk so we can review the profile. Do not assume verification unless the website has genuinely checked a listing.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Location",
      title: "Convenient Location and Connectivity",
      body:
        "HSR Layout connects with several established neighbourhoods in Bengaluru, making it a practical starting point for exploring nearby locations. Road links towards Outer Ring Road, Bellandur, and Sarjapur Road provide access to commercial centres and residential districts. Actual journey times depend on traffic, time of day, and the starting point.",
      bodyRich: buildServicesHighlightRich("HSR Layout"),
      ...sectionPhoto(hsrSections, 1),
      subsections: [
        {
          title: "A variety of nearby amenities",
          body:
            "The neighbourhood offers plenty of everyday amenities, including cafés, restaurants, supermarkets, fitness centres, and shopping destinations. Agara Lake and nearby green spaces also provide options for people interested in outdoor recreation.",
        },
        {
          title: "Explore profiles relevant to HSR Layout",
          body:
            "Visitors looking for Russian escort profiles in HSR Layout can browse individual listings to understand descriptions, photographs, location information, and contact options where available. Reviewing each profile separately helps visitors make informed decisions based on current listing information.",
        },
        {
          title: "Nearby areas to consider",
          body:
            "Depending on location preferences, visitors may also explore listings associated with Koramangala, BTM Layout, Bellandur, and Sarjapur Road. Check the location stated on each listing to avoid confusion.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Neighbourhood",
      title: "Discover HSR Layout and Its Neighbourhood",
      body:
        "HSR Layout is a well-connected residential and commercial area in southeastern Bengaluru. Its planned sectors, cafés, restaurants, green spaces, and proximity to major business districts make it a popular neighbourhood for residents and visitors alike.",
      subsections: [
        {
          title: "A practical base in Bengaluru",
          body:
            "Whether you are visiting for work or leisure, HSR Layout offers a convenient base for exploring the city. Visitors researching Russian escort profiles in HSR Layout can also use this guide to learn about the neighbourhood, nearby amenities, dining options, and local transport.",
        },
        {
          title: "Clear information and respectful communication",
          body:
            "Before making an enquiry, review the profile details and confirm availability, location, and any relevant arrangements directly. Choose listings that provide clear information, respect privacy, and support consensual interactions.",
        },
      ],
      bodyRich: buildCoverageHubRich("HSR Layout"),
    },
    {
      variant: "beige",
      eyebrow: "Transport",
      title: "Getting Around HSR Layout",
      centerContent: true,
      body:
        "HSR Layout connects to nearby neighbourhoods through major routes, including Outer Ring Road and roads towards Sarjapur Road, Koramangala, and BTM Layout. Visitors can use buses, auto-rickshaws, and app-based taxis, depending on their destination.",
      subsections: [
        {
          title: "Plan for Bengaluru traffic",
          body:
            "Bengaluru traffic can be heavy during commuting hours, so allow extra time for journeys and confirm pickup locations when arranging transport. Check current public transport routes before travelling.",
        },
      ],
    },
  ],
  faq: {
      title: "Frequently Asked Questions",
    items: [
        {
        question: "What is HSR Layout known for?",
        answer:
            "HSR Layout is known for its planned residential sectors, cafés, restaurants, parks, and convenient access to southeastern Bengaluru's business districts.",
        },
        {
        question: "Which places are near HSR Layout?",
        answer:
            "Nearby areas include Koramangala, BTM Layout, Bellandur, and Sarjapur Road. Each offers different dining, shopping, and commercial options.",
        },
        {
        question: "Are there good cafés and restaurants in HSR Layout?",
        answer:
            "Yes. The neighbourhood has speciality coffee shops, vegetarian restaurants, casual eateries, and places for breakfast, lunch, and dinner.",
        },
        {
        question: "Is HSR Layout convenient for visitors?",
        answer:
            "HSR Layout offers a range of accommodation, dining, and transport options. Visitors should choose a location based on their itinerary and check travel times before setting out.",
        },
        {
        question: "How can I explore Russian escort profiles in HSR Layout?",
        answer:
            "Review the available profiles, read the details carefully, and contact the relevant provider to confirm availability, expectations, and arrangements.",
        },
      ],
    },
  sidebar: [
    {
      type: "rows",
      title: "HSR Layout desk",
      icon: Clock,
      rows: [
        { label: "Availability", value: "24/7 enquiries" },
        { label: "Peak hours", value: "7 PM – 1 AM" },
        { label: "Typical ETA", value: "25–35 min" },
      ],
    },
    {
      type: "rows",
      title: "Coverage",
      icon: MapPin,
      rows: [
        { label: "HSR sectors", value: "Sectors 1–7" },
        { label: "Koramangala", value: "Nearby · 15–25 min" },
        { label: "Bellandur", value: "ORR · 20–35 min" },
        { label: "BTM Layout", value: "South · 20–30 min" },
      ],
    },
    {
      type: "rows",
      title: "Hotels to research",
      icon: Building2,
      rows: [
        { label: "Bloom Sector 3", value: "HSR Layout" },
        { label: "Bloom Club Road", value: "HSR Layout" },
        { label: "S By Z Hotels", value: "HSR" },
      ],
    },
    {
      type: "rows",
      title: "Contact",
      icon: Phone,
      rows: [
        { label: "Phone", value: "+91 73300 04111" },
        { label: "WhatsApp", value: "Available" },
        { label: "Response", value: "Typically within minutes" },
      ],
    },
    {
      type: "list",
      title: "Portal highlights",
      icon: Globe,
      items: [
        "Location-based HSR Layout profiles",
        "Review before you message",
        "Hotel & café coordination",
        "Russian & international roster",
        "Discreet southeastern outcall",
        "Respectful communication first",
      ],
    },
    {
      type: "list",
      title: "Popular services",
      icon: Star,
      items: [
        "Bloom Hotel outcall",
        "Dinner & café dates",
        "Overnight stays",
        "Residence visits",
        "Business-travel companionship",
        "Weekend city breaks",
      ],
    },
  ],
  finalCta: {
    title: "Plan your HSR Layout visit with clear expectations",
    body:
      "Share your preferred sector, hotel or residence, timing, and the kind of companionship you have in mind. Our desk helps you review listings, confirm practical details, and keep communication respectful and private.",
  },
  seo: {
    title: "Russian Escorts in HSR Layout, Bengaluru | Foreign Escort",
    description:
      "Explore Russian escort profiles in HSR Layout, Bengaluru, with a local guide to nearby cafés, restaurants, parks, hotels, and neighbouring areas.",
    keywords:
      "Russian escorts HSR Layout, Russian escorts Bengaluru, HSR Layout escort listings, hotels HSR Layout, cafés HSR Layout Bangalore",
    robots: "index, follow",
  },
};
