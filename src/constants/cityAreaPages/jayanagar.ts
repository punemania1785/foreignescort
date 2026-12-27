import { Clock, MapPin, Phone, Star } from "lucide-react";
import { JAYANAGAR_PAGE_IMAGES } from "@/constants/profileImages";
import type { CityAreaImage, CityAreaPageConfig } from "./types";

const JAYANAGAR_SLUG = "jayanagar-russian-escorts";
const HOMEPAGE = "/";
const BANGALORE_HUB = "/russian-escorts-in-bangalore";

const jaySections = JAYANAGAR_PAGE_IMAGES.sections;

function sectionPhoto(sections: CityAreaImage[], index: number) {
  const item = sections[index];
  return { image: item.src, imageAlt: item.alt };
}

export const JAYANAGAR_AREA_PAGE: CityAreaPageConfig = {
  slug: JAYANAGAR_SLUG,
  city: "Bangalore",
  areaName: "Jayanagar",
  areaShortName: "Jayanagar",
  parentHubSlug: "russian-escorts-in-bangalore",
  parentHubLabel: "Bangalore",
  heroImage: JAYANAGAR_PAGE_IMAGES.hero.src,
  heroImageAlt: JAYANAGAR_PAGE_IMAGES.hero.alt,
  rosterImages: JAYANAGAR_PAGE_IMAGES.roster,
  heroEyebrow: "Jayanagar · South Bangalore",
  heroTitle: "Jayanagar Russian Escorts ",
  heroIntro:
    "Jayanagar is a quieter side of Bangalore — tree-lined streets, family cafés, and peaceful mornings. After dark, the same neighbourhood still rewards a well-planned evening. Our companions serve it with the discretion that keeps your name off every record. Russian companions who arrive at your door with professional presentation and clear timing. One message to the desk. Confirmed details. A discreet arrival. Jayanagar companions — verified, discreet, and unforgettable.",
  introTitle: "About Jayanagar — Where the Night Keeps Its Secrets",
  introBody: [],
  hideIntroHubFooter: true,
  introRich: [
    [
      {
        text:
          "Jayanagar looks peaceful — tree-lined streets, family cafés, and quiet mornings. Our companions serve this neighbourhood with the discretion that keeps your name off every record. From business travellers to locals who value a private evening — our ",
      },
      { text: "Jayanagar escorts", emphasis: true },
      {
        text:
          " are here for it. ",
      },
      { text: "Russian escorts", href: HOMEPAGE },
      {
        text:
          " who speak several languages and are comfortable in conversation. Companions near your door, with discreet arrival confirmed by the desk. The evening starts here, and the details stay private.",
      },
    ],
    [
      {
        text:
          "Browse this guide for Russian escorts Jayanagar, female escorts, and discreet South Bangalore outcall — without the noise of a public listing.",
      },
    ],
  ],
  sections: [
    {
      variant: "dark",
      eyebrow: "Jayanagar",
      title: "What Makes Jayanagar Special — And Why Our Companions Fit Right In",
      body:
        "Jayanagar balances quiet charm with a considered evening pace — our companions match that contrast with polish outside and discretion behind closed doors.",
      bodyRich: [
        { text: "Verified " },
        { text: "Russian escorts in Jayanagar", href: `/${JAYANAGAR_SLUG}` },
        { text: " on this page are matched to your hotel, residence, and timing across Jayanagar blocks." },
      ],
      ...sectionPhoto(jaySections, 0),
      leftAside: {
        heading: "Same-day outcall in Jayanagar",
        body:
          "Oberoi, Leela Palace, Vivanta and residences across 4th–11th Block — message us with your location and preferred time. We confirm availability and discreet arrival on WhatsApp.",
        ctaLabel: "Book in Jayanagar",
        highlights: [
          { label: "Typical ETA", value: "30–40 min" },
          { label: "Peak demand", value: "7 PM – 1 AM" },
          { label: "Hotels we cover", value: "Oberoi · Leela · Taj" },
          { label: "Booking desk", value: "WhatsApp · 24/7" },
        ],
      },
      subsections: [
        {
          title: "The Quiet Charm",
          body:
            "Jayanagar is Bangalore's most peaceful neighbourhood — tree-lined streets, family-run cafés, and a pace that lets you breathe. Our companions know the quieter restaurants, residences, and hotels where a private evening can stay low-key.",
        },
        {
          title: "Shopping & Dining",
          body:
            "From 4th Block's shopping complex to 11th Main's cafés — Jayanagar is a food lover's neighbourhood. Our Russian companions know the best places for dinner, with hotel or residence outcall arranged afterwards if you wish.",
        },
        {
          title: "Business Travellers & Locals",
          body:
            "Jayanagar is where locals unwind and travellers escape the city's chaos. Our Jayanagar escorts understand both worlds — and they fit right in.",
        },
        {
          title: "Absolute Discretion",
          body:
            "Your reputation is everything in Jayanagar. Our companions arrive professionally dressed, quietly confident, and leave without drawing attention. No records. No traces.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Services",
      title: "Our Jayanagar Services — Built for Your Evening",
      body:
        "We offer a full range of services tailored to the Jayanagar lifestyle. From quiet dinners to discreet hotel outcall — our Russian companions are versatile, adaptable, and always ready.",
      ...sectionPhoto(jaySections, 1),
      bullets: [
        {
          title: "Dinner Companionship",
          body: "Elegant companions for fine dining and quiet evenings.",
        },
        {
          title: "Hotel Outcall",
          body: "Discreet Jayanagar escorts to your hotel or serviced apartment.",
        },
        {
          title: "Overnight Stays",
          body: "Russian companions for unhurried overnight stays, confirmed in advance.",
        },
        {
          title: "Event Plus-One",
          body: "Family gatherings, corporate events, and private parties.",
        },
      ],
      bodyRich: [
        {
          text:
            "Each service is designed for genuine connection — while respecting your privacy, your schedule, and your preferences. Stay on this guide for ",
        },
        { text: "female escorts", emphasis: true },
        { text: " and " },
        { text: "Russian escorts Jayanagar", emphasis: true },
        { text: " matched to your evening — dinner, hotel outcall, or overnight." },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Coverage",
      title: "Popular Jayanagar Destinations — Where the Night Begins",
      body: "From 4th Block to Banashankari — South Bangalore covered with one discreet standard.",
      ...sectionPhoto(jaySections, 2),
      subsections: [
        { title: "Jayanagar 4th Block", body: "The heart of shopping and Jayanagar escorts territory." },
        { title: "Jayanagar 11th Main", body: "Cafés by day, dinner dates and quiet evenings after dark." },
        { title: "Jayanagar 3rd Block", body: "Quiet lanes and companions nearby." },
        { title: "Jayanagar 9th Block", body: "Residential charm and discreet outcall." },
        { title: "JP Nagar", body: "A short drive for Russian companions and private evenings." },
        { title: "Banashankari", body: "Quiet residences for companions near your door." },
      ],
      bodyRich: [
        {
          text:
            "Every location is covered by the same desk, the same standard, and the same promise — verified companions and discreet arrival across South Bangalore. Travelling beyond Jayanagar? Browse ",
        },
        { text: "Russian escorts in Bangalore", href: BANGALORE_HUB },
        { text: " on our city hub, or stay here for " },
        { text: "female escorts", emphasis: true },
        { text: " and " },
        { text: "Russian escorts", emphasis: true },
        { text: " matched to your block the same evening." },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Why us",
      title: "Why Choose Our Companions in Jayanagar",
      body: "Our Jayanagar desk serves residents and travellers who want refinement in public and privacy in private.",
      ...sectionPhoto(jaySections, 3),
      subsections: [
        {
          title: "Local Knowledge",
          body:
            "Our Jayanagar companions know the area well — the best restaurants, the quietest bars, the most discreet hotels. Let her guide the evening.",
        },
        {
          title: "Professional Standards",
          body:
            "We maintain the highest standards — matching the area's refined environment while meeting the expectations of a discreet booking.",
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
            "Our Russian companions in Jayanagar are educated, well-spoken, and comfortable in social settings. They can hold a conversation at dinner and keep the evening composed afterwards.",
        },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Nightlife",
      title: "Jayanagar's Growing Nightlife — Where the Night Comes Alive",
      body:
        "Jayanagar has quietly become one of Bangalore's more underrated nightlife spots — bars, cafés, and lounges for every taste and budget. The area's relaxed crowd has created a demand for evenings that keep going until later hours. Rooftop bars with city views. Craft beer breweries. Quiet wine bars hosting tastings. Companions can join a planned dinner or a later hotel outcall, with timing confirmed by the desk.",
      ...sectionPhoto(jaySections, 4),
    },
    {
      variant: "beige",
      eyebrow: "Pubs & bars",
      title: "Trendy Pubs and Bars in Jayanagar",
      body: "Low-key venues for a social start — continue privately if you wish, with details confirmed by the desk.",
      ...sectionPhoto(jaySections, 5),
      subsections: [
        {
          title: "The Permit Room",
          body:
            "A quirky bar with a nostalgic vibe — great cocktails, tasty food, and a crowd that knows how to have fun. A natural first stop before a quieter dinner or a hotel outcall arranged with the desk.",
        },
        {
          title: "Byg Brewski",
          body:
            "A large microbrewery with fresh beers and a lively atmosphere. Themed nights and special events that keep the evening going — with companions available nearby for a later hotel booking.",
        },
        {
          title: "Foo Brigade Road",
          body:
            "Pan-Asian cuisine, creative cocktails, and a sophisticated crowd. Russian companions nearby, available when you are ready to book.",
        },
        {
          title: "Bangalore Brew Works",
          body:
            "Craft beer, good music, and a relaxed vibe. A perfect place to start the evening with a companion before a quieter close to the night.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Entertainment",
      title: "Party Scene and Entertainment — Where Jayanagar Lets Loose",
      body:
        "Jayanagar's party scene is growing — venues that host some of the city's most exciting events. Live music performances. Themed parties that attract crowds from across Bangalore. Weekend parties feature special performances and exclusive gatherings. The area's central location and variety of venues ensure there's always something happening — from intimate gatherings to larger celebrations. A companion can join as a plus-one, with later hotel coordination handled privately by the desk.",
      ...sectionPhoto(jaySections, 6),
    },
    {
      variant: "dark",
      eyebrow: "Hotels",
      title: "Luxury Hotels and Accommodations in Jayanagar",
      body:
        "Jayanagar is surrounded by some of Bangalore's finest hotels — modern amenities and services suited to both business stays and private evenings.",
      ...sectionPhoto(jaySections, 7),
      subsections: [
        {
          title: "The Oberoi",
          body:
            "Luxury at its finest. Elegant rooms, fine dining, and Russian companions who understand five-star hotel etiquette. The bars and lounges are well suited to meetings — and to a discreet dinner date.",
        },
        {
          title: "The Leela Palace",
          body:
            "A landmark hotel with beautiful surroundings. A perfect blend of business and leisure. The restaurants and bars are frequented by guests and locals — a comfortable setting for a companion dinner.",
        },
        {
          title: "Taj West End",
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
        "Jayanagar's cultural scene reflects its diverse community. Cultural events, food festivals, and social gatherings bring people together — useful context if you want a companion for a public evening. Many restaurants and venues organise wine tastings, cooking classes, and cultural performances. Popular among locals and visitors — a vibrant social scene that's always evolving.",
    },
    {
      variant: "dark",
      eyebrow: "Book now",
      title: "Getting Started — One Message. One Companion. Zero Complications.",
      body:
        "Contacting us is simple and confidential. Tell us your preferences, your schedule, and your specific needs — we'll ensure the best possible experience. Our team is available 24/7 to assist with bookings and answer any questions. Whether you're a business traveller, a local, or someone exploring the area — we're here to help you make meaningful connections in the heart of Jayanagar. No forms. No awkward questions. Just a direct conversation with the desk.",
      bodyRich: [
        { text: "Ready tonight? Message the desk with your block, hotel, and preferred vibe — " },
        { text: "Jayanagar escorts", emphasis: true },
        { text: " and " },
        { text: "Russian escorts Jayanagar", emphasis: true },
        { text: " availability is confirmed privately on WhatsApp." },
      ],
    },
  ],
  sidebar: [
    {
      type: "rows",
      title: "Service Hours",
      icon: Clock,
      rows: [
        { label: "Available", value: "24/7" },
        { label: "Peak Hours", value: "7 PM – 1 AM" },
        { label: "Weekend", value: "All Day" },
      ],
    },
    {
      type: "rows",
      title: "Coverage Area",
      icon: MapPin,
      rows: [
        { label: "Jayanagar", value: "Blocks 3–11" },
        { label: "JP Nagar", value: "6 km" },
        { label: "Banashankari", value: "8 km" },
        { label: "BTM Layout", value: "10 km" },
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
        "Quiet Evening Dates",
        "Private Meetings",
      ],
    },
  ],
  finalCta: {
    title: "Getting Started — One Message. One Companion. Zero Complications.",
    body:
      "Tell us your preferences, schedule and hotel or residence details. Our Jayanagar desk confirms availability privately — 24/7 on WhatsApp.",
  },
  seo: {
    title: "Jayanagar Escorts | Warm Russian GFE in South Bangalore",
    description:
      "South Bangalore's quieter side — warm Russian companions for Jayanagar homes, quiet hotels and unhurried dinner dates without the drama.",
    keywords:
      "Jayanagar escorts, Russian escorts Jayanagar, female escorts Jayanagar, escorts near Jayanagar, discreet escorts Bangalore",
    robots: "index, follow",
  },
};
