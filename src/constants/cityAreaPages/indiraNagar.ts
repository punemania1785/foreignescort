import { Clock, MapPin, Phone, Star } from "lucide-react";
import { INDIRANAGAR_PAGE_IMAGES } from "@/constants/profileImages";
import type { CityAreaImage, CityAreaPageConfig } from "./types";
import {
  buildAreaIntroRich,
  buildBookNowHighlightRich,
  buildCoverageHubRich,
  buildSamePageSectionRich,
  buildServicesHighlightRich,
} from "./bangaloreAreaSeoRich";

const INDIRANAGAR_SLUG = "indira-nagar-russian-escorts";

const inSections = INDIRANAGAR_PAGE_IMAGES.sections;

function sectionPhoto(sections: CityAreaImage[], index: number) {
  const item = sections[index];
  return { image: item.src, imageAlt: item.alt };
}

export const INDIRANAGAR_AREA_PAGE: CityAreaPageConfig = {
  slug: INDIRANAGAR_SLUG,
  city: "Bangalore",
  areaName: "Indiranagar",
  areaShortName: "Indiranagar",
  parentHubSlug: "russian-escorts-in-bangalore",
  parentHubLabel: "Bangalore",
  heroImage: INDIRANAGAR_PAGE_IMAGES.hero.src,
  heroImageAlt: INDIRANAGAR_PAGE_IMAGES.hero.alt,
  rosterImages: INDIRANAGAR_PAGE_IMAGES.roster,
  heroEyebrow: "Indiranagar · East-Central",
  heroTitle: "Indira Nagar's Premier Escort Services",
  heroIntro:
    "Indiranagar is where Bangalore's evenings take shape — cafés, rooftops, and hotels that stay lively after dark. Our verified companions serve this neighbourhood with the discretion it demands. Russian companions who arrive at your hotel, residence, or a planned dinner with clear timing and professional presentation. One message to the desk. Confirmed details. A well-coordinated evening. Indiranagar companions — verified, discreet, and unforgettable.",
  introTitle: "About Indiranagar — Where Bangalore Comes to Unwind",
  introBody: [],
  hideIntroHubFooter: true,
  introRich: buildAreaIntroRich(
    "Indiranagar",
    "Indiranagar is Bangalore's most stylish neighbourhood — cafés, bars, and evenings that never really wind down. The right companion matches that pace with conversation, presence, and discretion. From business travellers to locals who value a well-planned evening — our ",
  ),
  sections: [
    {
      variant: "dark",
      eyebrow: "Indiranagar",
      title: "What Makes Indiranagar Special — And Why Our Companions Fit Right In",
      body:
        "Indiranagar blends style, nightlife and privacy — our companions match the neighbourhood with confidence in public and discretion in private.",
      bodyRich: buildSamePageSectionRich("Indiranagar", INDIRANAGAR_SLUG),
      ...sectionPhoto(inSections, 0),
      leftAside: {
        heading: "Same-day outcall in Indiranagar",
        body:
          "Leela Palace, Oberoi, Vivanta and serviced apartments on 100 Feet Road — message us with your hotel or residence and preferred time. We confirm availability and discreet arrival on WhatsApp.",
        ctaLabel: "Book in Indiranagar",
        highlights: [
          { label: "Typical ETA", value: "25–35 min" },
          { label: "Peak demand", value: "8 PM – 2 AM" },
          { label: "Hotels we cover", value: "Leela · Oberoi · Vivanta" },
          { label: "Booking desk", value: "WhatsApp · 24/7" },
        ],
      },
      subsections: [
        {
          title: "The Nightlife Capital",
          body:
            "Indiranagar is Bangalore's nightlife capital — pubs, clubs, and rooftop bars that stay alive till the early hours. Our companions know the venues, the quieter rooms, and how to keep an evening polished from the first drink to a discreet hotel arrival.",
        },
        {
          title: "Five-Star Hotels",
          body:
            "From The Leela to The Oberoi, Indiranagar is surrounded by the city's finest hotels. Our Russian companions are prepared for these properties — professional arrival, city views, and the discretion they demand. Companions near your hotel, typically available within the hour.",
        },
        {
          title: "Business Travellers",
          body:
            "Indiranagar is where deals are made and evenings unwind. Our Indiranagar companions understand the business traveller's schedule — late nights, early flights, and the need for good company in between.",
        },
        {
          title: "Absolute Discretion",
          body:
            "Your reputation is everything in Indiranagar. Our companions arrive professionally dressed, quietly confident, and leave without drawing attention. No records. No traces.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Services",
      title: "Our Indiranagar Services — Built for Your Evening",
      body:
        "We offer a full range of services tailored to the Indiranagar lifestyle. From business dinners to discreet hotel outcall — our Russian companions are versatile, adaptable, and always ready.",
      ...sectionPhoto(inSections, 1),
      bullets: [
        {
          title: "Dinner Companionship",
          body: "Elegant companions for five-star dining and rooftop drinks.",
        },
        {
          title: "Hotel Outcall",
          body: "Discreet Indiranagar escorts to your hotel or serviced apartment.",
        },
        {
          title: "Overnight Stays",
          body: "Russian companions for unhurried overnight stays, confirmed in advance.",
        },
        {
          title: "Event Plus-One",
          body: "Corporate galas, product launches, and private parties.",
        },
      ],
      bodyRich: buildServicesHighlightRich("Indiranagar"),
    },
    {
      variant: "dark",
      eyebrow: "Coverage",
      title: "Popular Indiranagar Destinations — Where the Night Begins",
      body: "From 100 Feet Road to HAL Road — one desk covers East-Central Bangalore end to end.",
      ...sectionPhoto(inSections, 2),
      subsections: [
        { title: "100 Feet Road", body: "The heart of Indiranagar's nightlife and Indiranagar escorts territory." },
        { title: "12th Main", body: "Cafés by day, dinner dates and late evenings after dark." },
        { title: "CMH Road", body: "Pubs, lounges, and companions nearby." },
        { title: "Domlur", body: "Five-star hotels and discreet outcall." },
        { title: "Koramangala", body: "A short drive for Russian companions and private evenings." },
        { title: "HAL Road", body: "Quiet residences for companions near your door." },
      ],
      bodyRich: buildCoverageHubRich("Indiranagar"),
    },
    {
      variant: "beige",
      eyebrow: "Why us",
      title: "Why Choose Our Companions in Indiranagar",
      body: "We built our Indiranagar desk for travellers, residents and professionals who expect polish without compromise.",
      ...sectionPhoto(inSections, 3),
      subsections: [
        {
          title: "Local Knowledge",
          body:
            "Our Indiranagar companions know the area well — the best restaurants, the quietest bars, the most discreet hotels. Let her guide the evening.",
        },
        {
          title: "Professional Standards",
          body:
            "We maintain the highest standards — matching the area's stylish environment while meeting the expectations of a discreet booking.",
        },
        {
          title: "Flexible Scheduling",
          body:
            "From business hours to late-night outings — our companions accommodate every schedule. Book when you're ready. Arrival is confirmed with the desk.",
        },
        {
          title: "Absolute Discretion",
          body:
            "Your privacy is our priority. No stored files. No follow-up calls. No traces. Just a private evening, handled quietly.",
        },
        {
          title: "Quality Companions",
          body:
            "Our Russian companions in Indiranagar are educated, well-spoken, and comfortable in social settings. They can hold a conversation at dinner and keep the evening composed afterwards.",
        },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Nightlife",
      title: "Indiranagar's Electric Nightlife — Where the Party Never Stops",
      body:
        "Indiranagar has earned its reputation as Bangalore's nightlife capital — bars, clubs, and rooftop lounges for every taste and budget. The area's stylish, energetic crowd has created a demand for evenings that keep going until the early hours. Underground clubs. Rooftop bars with stunning city views. Craft beer breweries. Wine bars hosting tastings. Companions can join a planned dinner or a later hotel outcall, with timing confirmed by the desk.",
      ...sectionPhoto(inSections, 4),
    },
    {
      variant: "beige",
      eyebrow: "Pubs & bars",
      title: "Trendy Pubs and Bars in Indiranagar",
      body: "Start somewhere social — continue somewhere private if you wish. These venues set the mood for a well-planned evening with a companion.",
      ...sectionPhoto(inSections, 5),
      subsections: [
        {
          title: "Toit",
          body:
            "A landmark microbrewery — fresh beers, wood-fired pizzas, and a crowd that knows how to have fun. A natural first stop before a quieter dinner or a hotel outcall arranged with the desk.",
        },
        {
          title: "Bob's Bar",
          body:
            "A lively local favourite. Energetic atmosphere, great music, affordable drinks. Themed nights and special events that keep the evening going — with companions available nearby for a later hotel booking.",
        },
        {
          title: "The Humming Tree",
          body:
            "Live music, creative cocktails, and a crowd that appreciates quality. Russian companions nearby, available when you are ready to book.",
        },
        {
          title: "Windmills Craftworks",
          body:
            "Jazz, craft beer, and a sophisticated crowd. A perfect place to start the evening with a companion before a quieter close to the night.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Entertainment",
      title: "Party Scene and Entertainment — Where Indiranagar Lets Loose",
      body:
        "Indiranagar's party scene is well known — venues that host the city's most exciting events. International DJs. Live music performances. Themed parties that attract crowds from across Bangalore and beyond. Weekend parties feature special performances, themed events, and exclusive gatherings. The area's central location and variety of venues ensure there's always something happening — from intimate gatherings to large-scale events. A companion can join as a plus-one, with later hotel coordination handled privately by the desk.",
      ...sectionPhoto(inSections, 6),
    },
    {
      variant: "dark",
      eyebrow: "Hotels",
      title: "Luxury Hotels and Accommodations in Indiranagar",
      body:
        "Indiranagar is home to Bangalore's finest hotels — modern amenities and services suited to both business stays and private evenings.",
      ...sectionPhoto(inSections, 7),
      subsections: [
        {
          title: "The Leela Palace",
          body:
            "Luxury at its finest. Elegant rooms, fine dining, and Russian companions who understand five-star hotel etiquette. The bars and lounges are well suited to meetings — and to a discreet dinner date.",
        },
        {
          title: "The Oberoi",
          body:
            "A landmark hotel with beautiful surroundings. A perfect blend of business and leisure. The restaurants and bars are frequented by guests and locals — a comfortable setting for a companion dinner.",
        },
        {
          title: "Taj MG Road",
          body:
            "Modern comfort with excellent facilities. The restaurants and bars provide great options for dining and socialising — with discreet hotel outcall available nearby.",
        },
        {
          title: "Vivanta by Taj",
          body:
            "Contemporary comfort in the heart of the city. Convenient for work, entertainment, and discreet outcall. Escorts near your door within the hour.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Social scene",
      title: "Cultural Events and Social Scene — Where Connections Begin",
      body:
        "Indiranagar's cultural scene reflects its diverse international community. Cultural events, food festivals, and social gatherings bring people together — useful context if you want a companion for a public evening. Many restaurants and venues organise wine tastings, cooking classes, and cultural performances. Popular among locals and expats — a vibrant social scene that's always evolving.",
    },
    {
      variant: "dark",
      eyebrow: "Book now",
      title: "Getting Started — One Message. One Companion. Zero Complications.",
      body:
        "Contacting us is simple and confidential. Tell us your preferences, your schedule, and your specific needs — we'll ensure the best possible experience. Our team is available 24/7 to assist with bookings and answer any questions. Whether you're a business traveller, a local, or someone exploring the area — we're here to help you make meaningful connections in the heart of Indiranagar. No forms. No awkward questions. Just a direct conversation with the desk.",
      bodyRich: buildBookNowHighlightRich("Indiranagar"),
    },
  ],
  sidebar: [
    {
      type: "rows",
      title: "Service Hours",
      icon: Clock,
      rows: [
        { label: "Available", value: "24/7" },
        { label: "Peak Hours", value: "8 PM – 2 AM" },
        { label: "Weekend", value: "All Day" },
      ],
    },
    {
      type: "rows",
      title: "Coverage Area",
      icon: MapPin,
      rows: [
        { label: "Indiranagar", value: "100 Ft · 12th Main" },
        { label: "CMH Road", value: "Full" },
        { label: "Domlur", value: "4 km" },
        { label: "HAL Road", value: "6 km" },
      ],
    },
    {
      type: "rows",
      title: "Contact",
      icon: Phone,
      rows: [
        { label: "Phone", value: "+91 73300 04111" },
        { label: "WhatsApp", value: "Available" },
        { label: "Telegram", value: "Message the desk" },
      ],
    },
    {
      type: "list",
      title: "Popular Services",
      icon: Star,
      items: [
        "Dinner Companionship",
        "Hotel Outcall",
        "Overnight Stays",
        "Event Plus-One",
        "Nightlife Dates",
        "Private Meetings",
      ],
    },
  ],
  finalCta: {
    title: "Getting Started — One Message. One Companion. Zero Complications.",
    body:
      "Tell us your preferences, schedule and hotel details. Our Indiranagar desk confirms availability privately — 24/7 on WhatsApp.",
  },
  seo: {
    title: "Indiranagar Escorts | Chic Russian Companions on 100ft Road",
    description:
      "100ft Road dinner dates and late Indiranagar outcall — European and Russian companions curated for Bangalore's most style-conscious gentlemen.",
    keywords:
      "Indiranagar escorts, Russian escorts Indiranagar, female escorts Indiranagar, escorts near Indiranagar, foreign escorts Bangalore",
    robots: "index, follow",
  },
};
