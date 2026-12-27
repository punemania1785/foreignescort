import { Clock, MapPin, Phone, Star } from "lucide-react";
import { MARATHAHALLI_PAGE_IMAGES } from "@/constants/profileImages";
import type { CityAreaImage, CityAreaPageConfig } from "./types";
import {
  buildAreaIntroRich,
  buildBookNowHighlightRich,
  buildCoverageHubRich,
  buildSamePageSectionRich,
  buildServicesHighlightRich,
} from "./bangaloreAreaSeoRich";

const MARATHAHALLI_SLUG = "marathahalli-russian-escorts";

const marSections = MARATHAHALLI_PAGE_IMAGES.sections;

function sectionPhoto(sections: CityAreaImage[], index: number) {
  const item = sections[index];
  return { image: item.src, imageAlt: item.alt };
}

export const MARATHAHALLI_AREA_PAGE: CityAreaPageConfig = {
  slug: MARATHAHALLI_SLUG,
  city: "Bangalore",
  areaName: "Marathahalli",
  areaShortName: "Marathahalli",
  parentHubSlug: "russian-escorts-in-bangalore",
  parentHubLabel: "Bangalore",
  heroImage: MARATHAHALLI_PAGE_IMAGES.hero.src,
  heroImageAlt: MARATHAHALLI_PAGE_IMAGES.hero.alt,
  rosterImages: MARATHAHALLI_PAGE_IMAGES.roster,
  heroEyebrow: "Marathahalli · ORR · Tech Corridor",
  heroTitle: "Marathahalli Russian Escorts — Discreet Outcall on the ORR",
  heroIntro:
    "Marathahalli keeps a busy pace — Outer Ring Road, tech parks, late-night cafés, and hotels that serve professionals who work long hours. Our verified companions serve this neighbourhood with the discretion it demands. Russian companions who arrive at your hotel, serviced suite, or residence with clear timing and professional presentation. One message to the desk. Confirmed details. A well-coordinated evening. Marathahalli companions — verified, discreet, and unforgettable.",
  introTitle: "About Marathahalli Escorts — Companionship on the Tech Corridor",
  introBody: [],
  hideIntroHubFooter: true,
  introRich: buildAreaIntroRich(
    "Marathahalli",
    "Marathahalli is Bangalore's tech corridor — IT parks, startup offices, and professionals who work long hours. From business travellers to locals who want discreet company after work — our ",
  ),
  sections: [
    {
      variant: "dark",
      eyebrow: "Marathahalli",
      title: "What Makes Marathahalli Special — And Why Our Companions Fit Right In",
      body:
        "The ORR stays busy late — our companions match that pace with polish in the lobby and discretion once the evening is private.",
      bodyRich: buildSamePageSectionRich("Marathahalli", MARATHAHALLI_SLUG),
      ...sectionPhoto(marSections, 0),
      leftAside: {
        heading: "Same-day outcall on ORR",
        body:
          "Marriott, Radisson Blu, Novotel, Ibis and serviced apartments from Kalamandir to Brookefield — WhatsApp your hotel or residence and preferred time. We confirm a verified companion and a discreet ETA.",
        ctaLabel: "Book in Marathahalli",
        highlights: [
          { label: "Typical ETA", value: "30–45 min" },
          { label: "Peak demand", value: "8 PM – 2 AM" },
          { label: "Hotels we cover", value: "Marriott · Radisson · Novotel" },
          { label: "Booking desk", value: "WhatsApp · 24/7" },
        ],
      },
      subsections: [
        {
          title: "The Tech Corridor",
          body:
            "Marathahalli is Bangalore's IT hub — tech parks, startups, and professionals who work late. Our companions know the quieter hotels, serviced apartments, and residences where a private evening can stay discreet.",
        },
        {
          title: "Five-Star Hotels & Serviced Apartments",
          body:
            "From Marriott to serviced apartments along the ORR — Marathahalli is surrounded by well-regarded stays. Our Russian companions are prepared for these properties — professional arrival, city views, and the discretion they demand. Companions near your hotel, typically available within the hour.",
        },
        {
          title: "Business Travellers",
          body:
            "Marathahalli is where deals are made and evenings unwind. Our Marathahalli companions understand the business traveller's schedule — late nights, early flights, and the need for good company in between.",
        },
        {
          title: "Absolute Discretion",
          body:
            "Your reputation is everything in Marathahalli. Our companions arrive professionally dressed, quietly confident, and leave without drawing attention. No records. No traces.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Services",
      title: "Our Marathahalli Services — Built for Your Evening",
      body:
        "We offer a full range of services tailored to the Marathahalli lifestyle. From business dinners to discreet hotel outcall — our Russian companions are versatile, adaptable, and always ready.",
      ...sectionPhoto(marSections, 1),
      bullets: [
        {
          title: "Dinner Companionship",
          body: "Elegant companions for fine dining and a composed public evening.",
        },
        {
          title: "Hotel Outcall",
          body: "Discreet Marathahalli companions to your hotel or serviced apartment.",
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
      bodyRich: buildServicesHighlightRich("Marathahalli"),
    },
    {
      variant: "dark",
      eyebrow: "Coverage",
      title: "Popular Marathahalli Destinations — Where the Night Begins",
      body: "Outer Ring Road to Bellandur — every pin code is covered by the same discreet desk.",
      ...sectionPhoto(marSections, 2),
      subsections: [
        { title: "Outer Ring Road", body: "The heart of Marathahalli's nightlife and Marathahalli escorts territory." },
        { title: "ITPL Road", body: "Tech parks by day, hotel outcall and dinner dates after hours." },
        { title: "Kalamandir", body: "Quiet lanes and companions nearby for discreet outcall." },
        { title: "Brookefield", body: "Residential charm and discreet outcall to hotels and apartments." },
        { title: "Whitefield", body: "A short drive for Russian companions and private evenings — see our Whitefield desk too." },
        { title: "Bellandur", body: "Quiet residences for companions near your door." },
      ],
      bodyRich: buildCoverageHubRich("Marathahalli"),
    },
    {
      variant: "beige",
      eyebrow: "Why us",
      title: "Why Choose Our Companions in Marathahalli",
      body: "Founders, professionals, and frequent travellers — our Marathahalli companions bring polish to dinner and discretion afterwards.",
      ...sectionPhoto(marSections, 3),
      subsections: [
        {
          title: "Local Knowledge",
          body:
            "Our Marathahalli companions know the area well — the best restaurants, the quietest bars, the most discreet hotels. Let her guide the evening.",
        },
        {
          title: "Professional Standards",
          body:
            "We maintain the highest standards — matching the area's professional environment while meeting the expectations of a discreet booking.",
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
            "Our Russian companions in Marathahalli are educated, well-spoken, and comfortable in social settings. They can hold a conversation at dinner and keep the evening composed afterwards.",
        },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Nightlife",
      title: "Marathahalli's Electric Nightlife — Where the Night Comes Alive",
      body:
        "Marathahalli has quietly become one of Bangalore's more underrated nightlife spots — bars, cafés, and lounges for every taste and budget. The area's tech crowd has created a demand for evenings that keep going until later hours. Rooftop bars with city views. Craft beer breweries. Quiet wine bars hosting tastings. Companions can join a planned dinner or a later hotel outcall, with timing confirmed by the desk.",
      ...sectionPhoto(marSections, 4),
    },
    {
      variant: "beige",
      eyebrow: "Pubs & bars",
      title: "Trendy Pubs and Bars in Marathahalli",
      body: "Start with a drink somewhere social — continue privately if you wish, with details confirmed by the desk.",
      ...sectionPhoto(marSections, 5),
      subsections: [
        {
          title: "The Black Pearl",
          body:
            "A pirate-themed bar with great cocktails and a lively crowd. A natural first stop before a quieter dinner or a hotel outcall arranged with the desk.",
        },
        {
          title: "Byg Brewski",
          body:
            "A large microbrewery with fresh beers and a lively atmosphere. Themed nights and special events that keep the evening going — with companions available nearby for a later hotel booking.",
        },
        {
          title: "Prost",
          body:
            "A German-style pub with craft beers and a relaxed vibe. Russian companions nearby, available when you are ready to book.",
        },
        {
          title: "Big Brewsky",
          body:
            "Craft beer, good music, and a lively crowd. A perfect place to start the evening with a companion before a quieter close to the night.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Entertainment",
      title: "Party Scene and Entertainment — Where Marathahalli Lets Loose",
      body:
        "Marathahalli's party scene is growing — venues that host some of the city's most exciting events. Live music performances. Themed parties that attract crowds from across Bangalore. Weekend parties feature special performances and exclusive gatherings. The area's central location and variety of venues ensure there's always something happening — from intimate gatherings to larger celebrations. A companion can join as a plus-one, with later hotel coordination handled privately by the desk.",
      ...sectionPhoto(marSections, 6),
    },
    {
      variant: "dark",
      eyebrow: "Hotels",
      title: "Luxury Hotels and Accommodations in Marathahalli",
      body:
        "Marathahalli is surrounded by well-regarded hotels — modern amenities and services suited to both business stays and private evenings.",
      ...sectionPhoto(marSections, 7),
      subsections: [
        {
          title: "Marriott",
          body:
            "Luxury at its finest. Elegant rooms, fine dining, and Russian companions who understand five-star hotel etiquette. The bars and lounges are well suited to meetings — and to a discreet dinner date.",
        },
        {
          title: "Radisson Blu",
          body:
            "A landmark hotel with beautiful surroundings. A perfect blend of business and leisure. The restaurants and bars are frequented by guests and locals — a comfortable setting for a companion dinner.",
        },
        {
          title: "Novotel",
          body:
            "Modern comfort with excellent facilities. The restaurants and bars provide great options for dining and socialising — with discreet hotel outcall available nearby.",
        },
        {
          title: "Ibis",
          body:
            "Contemporary comfort along the ORR. Convenient for work, entertainment, and discreet outcall. Companions near your door, typically within the hour.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Social scene",
      title: "Cultural Events and Social Scene — Where Connections Begin",
      body:
        "Marathahalli's cultural scene reflects its diverse community. Cultural events, food festivals, and social gatherings bring people together — useful context if you want a companion for a public evening. Many restaurants and venues organise wine tastings, cooking classes, and cultural performances. Popular among locals and visitors — a vibrant social scene that's always evolving.",
    },
    {
      variant: "dark",
      eyebrow: "Book now",
      title: "Getting Started — One Message. One Companion. Zero Complications.",
      body:
        "Contacting us is simple and confidential. Tell us your preferences, your schedule, and your hotel or residence details — we'll help arrange the evening. Our team is available 24/7 to assist with bookings and answer any questions. Whether you're a business traveller, a local, or someone exploring the area — we're here to help you plan a discreet evening in Marathahalli. No forms. No awkward questions. Just a direct conversation with the desk.",
      bodyRich: buildBookNowHighlightRich("Marathahalli"),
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
        { label: "ORR Marathahalli", value: "Full stretch" },
        { label: "Whitefield", value: "12 km" },
        { label: "Bellandur", value: "6 km" },
        { label: "Brookefield", value: "5 km" },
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
        "ORR Serviced Apartments",
        "Private Meetings",
      ],
    },
  ],
  finalCta: {
    title: "Getting Started — One Message. One Companion. Zero Complications.",
    body:
      "Tell us your hotel, your preferences, and your window. Our Marathahalli desk confirms availability privately — 24/7 on WhatsApp.",
  },
  seo: {
    title: "Marathahalli Escorts | Russian Outcall Outer Ring & ORR Hotels",
    description:
      "Discreet Russian companions for ORR hotels, Brookefield residences and weekend stays in east Bangalore — clear timing and quiet coordination.",
    keywords:
      "Marathahalli escorts, Russian escorts Marathahalli, female escorts Marathahalli, escorts near Marathahalli, discreet escorts Bangalore",
    robots: "index, follow",
  },
};
