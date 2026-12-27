import { Clock, MapPin, Phone, Star } from "lucide-react";
import { MG_ROAD_PAGE_IMAGES } from "@/constants/profileImages";
import type { CityAreaImage, CityAreaPageConfig } from "./types";
import {
  buildAreaIntroRich,
  buildBookNowHighlightRich,
  buildCoverageHubRich,
  buildSamePageSectionRich,
  buildServicesHighlightRich,
} from "./bangaloreAreaSeoRich";

const MG_ROAD_SLUG = "mg-road-russian-escorts";

const mgSections = MG_ROAD_PAGE_IMAGES.sections;

function sectionPhoto(sections: CityAreaImage[], index: number) {
  const item = sections[index];
  return { image: item.src, imageAlt: item.alt };
}

export const MG_ROAD_AREA_PAGE: CityAreaPageConfig = {
  slug: MG_ROAD_SLUG,
  city: "Bangalore",
  areaName: "MG Road",
  areaShortName: "MG Road",
  parentHubSlug: "russian-escorts-in-bangalore",
  parentHubLabel: "Bangalore",
  heroImage: MG_ROAD_PAGE_IMAGES.hero.src,
  heroImageAlt: MG_ROAD_PAGE_IMAGES.hero.alt,
  rosterImages: MG_ROAD_PAGE_IMAGES.roster,
  heroEyebrow: "MG Road · Central Bangalore",
  heroTitle: "Russian Escorts in MG Road",
  heroIntro:
    "MG Road stays lively after dark — hotels, lounges, and restaurants along the central strip. Our verified companions serve this neighbourhood with the discretion it demands. Russian companions who arrive at your five-star suite, serviced apartment, or a planned dinner near Brigade Road with clear timing and professional presentation. One message to the desk. Confirmed details. MG companions who arrive on time, stay for the booked window, and leave without a trace. Discreet. Classy. Private.",
  introTitle: "About MG Road — Where Bangalore Comes to Unwind",
  introBody: [],
  hideIntroHubFooter: true,
  introRich: buildAreaIntroRich(
    "MG Road",
    "MG Road is the centre of Bangalore's nightlife — bars, lounges, and hotels where the city comes to unwind. From business travellers at nearby hotels to locals who value a well-planned evening — our ",
  ),
  sections: [
    {
      variant: "dark",
      eyebrow: "MG Road",
      title: "What Makes MG Road Special — And Why Our Companions Fit Right In",
      body:
        "MG Road is where business, nightlife and private evenings overlap — our companions match that pace with polish in public and discretion behind closed doors.",
      bodyRich: buildSamePageSectionRich("MG Road", MG_ROAD_SLUG),
      ...sectionPhoto(mgSections, 0),
      leftAside: {
        heading: "Same-day hotel outcall on MG Road",
        body:
          "Oberoi, Taj West End, Vivanta MG Road and serviced apartments on Residency Road — message us with your hotel and preferred time. We confirm companion availability and discreet arrival on WhatsApp.",
        ctaLabel: "Book on MG Road",
        highlights: [
          { label: "Typical ETA", value: "25–35 min" },
          { label: "Peak demand", value: "8 PM – 2 AM" },
          { label: "Hotels we cover", value: "Oberoi · Taj · Leela" },
          { label: "Booking desk", value: "WhatsApp · 24/7" },
        ],
      },
      subsections: [
        {
          title: "The Nightlife Capital",
          body:
            "MG Road is Bangalore's nightlife centre — pubs, clubs, and rooftop bars that stay alive till the early hours. Our companions know the venues, the quieter rooms, and how to keep an evening polished from the first drink to a discreet hotel arrival.",
        },
        {
          title: "Five-Star Hotels",
          body:
            "From The Oberoi to The Taj, MG Road is surrounded by the city's finest hotels. Our Russian companions are prepared for these properties — professional arrival, city views, and the discretion they demand. Companions near your hotel, typically available within the hour.",
        },
        {
          title: "Business Travellers",
          body:
            "MG Road is where deals are made and evenings unwind. Our MG companions understand the business traveller's schedule — late nights, early flights, and the need for good company in between.",
        },
        {
          title: "Absolute Discretion",
          body:
            "Your reputation is everything on MG Road. Our companions arrive professionally dressed, quietly confident, and leave without drawing attention. No records. No traces.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Services",
      title: "Our MG Road Services — Built for Your Evening",
      body:
        "We offer a full range of services tailored to the MG Road lifestyle. From business dinners to discreet hotel outcall — our Russian companions are versatile, adaptable, and always ready.",
      ...sectionPhoto(mgSections, 1),
      bullets: [
        {
          title: "Dinner Companionship",
          body: "Elegant companions for five-star dining and rooftop drinks.",
        },
        {
          title: "Hotel Outcall",
          body: "Discreet MG escorts to your hotel or serviced apartment.",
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
      bodyRich: buildServicesHighlightRich("MG Road"),
    },
    {
      variant: "dark",
      eyebrow: "Coverage",
      title: "Popular MG Road Destinations — Where the Night Begins",
      body:
        "From Brigade Road to Lavelle Road — our desk covers Central Bangalore with the same discreet standard end to end.",
      ...sectionPhoto(mgSections, 2),
      subsections: [
        { title: "MG Road", body: "The heart of Bangalore's nightlife and MG escorts territory." },
        { title: "Brigade Road", body: "Shopping by day, dinner dates and late evenings after dark." },
        { title: "Church Street", body: "Pubs, cafés, and companions nearby." },
        { title: "Residency Road", body: "Five-star hotels and discreet outcall." },
        { title: "Richmond Road", body: "Quiet streets for Russian companions and private evenings." },
        { title: "Lavelle Road", body: "Luxury residences and discreet companions near your door." },
      ],
      bodyRich: buildCoverageHubRich("MG Road"),
    },
    {
      variant: "beige",
      eyebrow: "Why us",
      title: "Why Choose Our Companions on MG Road",
      body: "We built our MG Road desk for executives, travellers and locals who expect professionalism and discretion.",
      ...sectionPhoto(mgSections, 3),
      subsections: [
        {
          title: "Local Knowledge",
          body:
            "Our MG companions know MG Road well — the best restaurants, the quietest bars, the most discreet hotels. Let her guide the evening.",
        },
        {
          title: "Professional Standards",
          body:
            "We maintain the highest standards — matching the area's business environment while meeting the expectations of a discreet booking.",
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
            "Our Russian companions on MG Road are educated, well-spoken, and comfortable in social settings. They can hold a conversation at dinner and keep the evening composed afterwards.",
        },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Nightlife",
      title: "MG Road's Electric Nightlife — Where the Party Never Stops",
      body:
        "MG Road has earned a reputation as Bangalore's nightlife centre — bars, clubs, and rooftop lounges for every taste and budget. The area's energetic crowd has created a demand for evenings that keep going until the early hours. Underground clubs. Rooftop bars with stunning city views. Craft beer breweries. Wine bars hosting tastings. Companions can join a planned dinner or a later hotel outcall, with timing confirmed by the desk.",
      ...sectionPhoto(mgSections, 4),
    },
    {
      variant: "beige",
      eyebrow: "Pubs & bars",
      title: "Trendy Pubs and Bars on MG Road",
      body: "Start with a drink somewhere lively — continue somewhere private if you wish. These venues set the tone for a well-planned evening with a companion.",
      ...sectionPhoto(mgSections, 5),
      subsections: [
        {
          title: "Skyye Lounge",
          body:
            "A rooftop bar with panoramic views of Bangalore — a composed setting for cocktails and conversation with a companion, with hotel outcall available afterwards if you wish.",
        },
        {
          title: "Toit",
          body:
            "A landmark microbrewery — fresh beers, wood-fired pizzas, and a crowd that knows how to have fun. A natural first stop before a quieter dinner or a hotel outcall arranged with the desk.",
        },
        {
          title: "Church Street Social",
          body:
            "Creative cocktails and well-regarded food. A relaxed atmosphere perfect for conversation. Russian companions nearby, available when you are ready to book.",
        },
        {
          title: "Plan B",
          body:
            "A lively local favourite. Energetic atmosphere, great music, affordable drinks. Themed nights and special events that keep the evening going — with companions available nearby for a later hotel booking.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Entertainment",
      title: "Party Scene and Entertainment — Where MG Road Lets Loose",
      body:
        "MG Road's party scene is well known — venues that host the city's most exciting events. International DJs. Live music performances. Themed parties that attract crowds from across Bangalore and beyond. Weekend parties feature special performances, themed events, and exclusive gatherings. The area's central location and variety of venues ensure there's always something happening — from intimate gatherings to large-scale events. A companion can join as a plus-one, with later hotel coordination handled privately by the desk.",
      ...sectionPhoto(mgSections, 6),
    },
    {
      variant: "dark",
      eyebrow: "Hotels",
      title: "Luxury Hotels and Accommodations on MG Road",
      body:
        "MG Road is home to Bangalore's finest hotels — modern amenities and services suited to both business stays and private evenings.",
      ...sectionPhoto(mgSections, 7),
      subsections: [
        {
          title: "The Oberoi Bangalore",
          body:
            "Luxury at its finest. Elegant rooms, fine dining, and Russian companions who understand five-star hotel etiquette. The bars and lounges are well suited to meetings — and to a discreet dinner date.",
        },
        {
          title: "The Taj West End",
          body:
            "A landmark hotel with beautiful surroundings. A perfect blend of business and leisure. The restaurants and bars are frequented by guests and locals — a comfortable setting for a companion dinner.",
        },
        {
          title: "The Leela Palace",
          body:
            "Modern comfort with excellent facilities. The restaurants and bars provide great options for dining and socialising — with discreet hotel outcall available nearby.",
        },
        {
          title: "Vivanta by Taj MG Road",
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
        "MG Road's cultural scene reflects its diverse international community. Cultural events, food festivals, and social gatherings bring people together — useful context if you want a companion for a public evening. Many restaurants and venues organise wine tastings, cooking classes, and cultural performances. Popular among locals and expats — a vibrant social scene that's always evolving.",
    },
    {
      variant: "dark",
      eyebrow: "Book now",
      title: "Getting Started — One Message. One Companion. Zero Complications.",
      body:
        "Contacting us is simple and confidential. Tell us your preferences, your schedule, and your specific needs — we'll ensure the best possible experience. Our team is available 24/7 to assist with bookings and answer any questions. Whether you're a business traveller, a local, or someone exploring the area — we're here to help you make meaningful connections in the heart of MG Road. No forms. No awkward questions. Just a direct conversation with the desk.",
      bodyRich: buildBookNowHighlightRich("MG Road"),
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
        { label: "MG Road", value: "Full Strip" },
        { label: "Brigade Road", value: "2 km" },
        { label: "Church Street", value: "1 km" },
        { label: "Indiranagar", value: "8 km" },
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
      "Tell us your preferences, schedule and hotel details. Our MG Road desk confirms availability privately — 24/7 on WhatsApp.",
  },
  seo: {
    title: "MG Road Escorts | Russian Models for Brigade & UB City Nights",
    description:
      "MG Road evenings with foreign companions who know the luxury hotels — dinner dates, five-star outcall, and discreet coordination along Bangalore's central strip.",
    keywords:
      "MG escorts, Russian escorts MG Road, female escorts MG Road, escorts near MG Road, discreet escorts Bangalore, female escorts in Bangalore, Russian escorts in MG Road, companions near me, foreign escorts in MG Road",
    robots: "index, follow",
  },
};
