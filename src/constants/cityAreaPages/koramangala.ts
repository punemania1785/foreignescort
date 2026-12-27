import { Clock, MapPin, Phone, Star } from "lucide-react";
import { KORAMANGALA_PAGE_IMAGES } from "@/constants/profileImages";
import type { CityAreaImage, CityAreaPageConfig } from "./types";
import {
  buildAreaIntroRich,
  buildBookNowHighlightRich,
  buildCoverageHubRich,
  buildSamePageSectionRich,
  buildServicesHighlightRich,
} from "./bangaloreAreaSeoRich";

const KORAMANGALA_SLUG = "koramangala-russian-escorts";

const korSections = KORAMANGALA_PAGE_IMAGES.sections;

function sectionPhoto(sections: CityAreaImage[], index: number) {
  const item = sections[index];
  return { image: item.src, imageAlt: item.alt };
}

export const KORAMANGALA_AREA_PAGE: CityAreaPageConfig = {
  slug: KORAMANGALA_SLUG,
  city: "Bangalore",
  areaName: "Koramangala",
  areaShortName: "Koramangala",
  parentHubSlug: "russian-escorts-in-bangalore",
  parentHubLabel: "Bangalore",
  heroImage: KORAMANGALA_PAGE_IMAGES.hero.src,
  heroImageAlt: KORAMANGALA_PAGE_IMAGES.hero.alt,
  rosterImages: KORAMANGALA_PAGE_IMAGES.roster,
  heroEyebrow: "Koramangala · Startup & Nightlife",
  heroTitle: "Koramangala Escorts — Verified Escorts in Bangalore's Most Electric Neighbourhood",
  heroIntro:
    "Koramangala keeps a lively pace — startups by day, restaurants and rooftops after dark. Our verified independent companions serve Bangalore's most happening neighbourhood with the discretion it demands. From startup founders to tech executives, from creatives to travellers — the desk matches company to your evening. Late-night coffee, a rooftop drink, or a hotel outcall after dinner. A night that starts with conversation and stays discreet. Professional. Private. Welcome to Koramangala.",
  introTitle: "About Koramangala — Where Ambition Meets Company",
  introBody: [],
  hideIntroHubFooter: true,
  introRich: buildAreaIntroRich(
    "Koramangala",
    "Koramangala has evolved into one of Bangalore's most dynamic and cosmopolitan neighbourhoods. Startup founders, tech professionals, artists, and entrepreneurs live here. Our desk serves people who value quality experiences and meaningful connections. Whether you're working late, exploring the food scene, or sharing the nightlife — our ",
  ),
  sections: [
    {
      variant: "dark",
      eyebrow: "Koramangala",
      title: "What Makes Koramangala Special — And Why Our Companions Fit Right In",
      body:
        "Koramangala attracts ambitious, social people who want company that matches their energy — sharp in conversation, composed in private.",
      bodyRich: buildSamePageSectionRich("Koramangala", KORAMANGALA_SLUG),
      ...sectionPhoto(korSections, 0),
      leftAside: {
        heading: "Same-day outcall across Koramangala blocks",
        body:
          "Vivanta, Holiday Inn Express, Treebo and serviced apartments across 1st–7th Block — message us with your pin, hotel or residence and preferred time. We confirm availability and discreet arrival on WhatsApp.",
        ctaLabel: "Book in Koramangala",
        highlights: [
          { label: "Typical ETA", value: "20–30 min" },
          { label: "Peak demand", value: "7 PM – 1 AM" },
          { label: "Hotels we cover", value: "Vivanta · Holiday Inn · Treebo" },
          { label: "Booking desk", value: "WhatsApp · 24/7" },
        ],
      },
      subsections: [
        {
          title: "Startup Culture",
          body:
            "Koramangala is home to startups and tech companies. Our companions understand the entrepreneurial mindset — conversations about business, technology, and innovation. They keep the evening easy to follow, from a late dinner to a discreet hotel arrival.",
        },
        {
          title: "Food and Nightlife",
          body:
            "The area is famous for its food and nightlife. From traditional South Indian restaurants to international cuisine, from quiet cafés to lively bars — our companions know the best places. Dinner can stay social, with hotel or residence outcall arranged afterwards if you wish.",
        },
        {
          title: "Cultural Diversity",
          body:
            "Koramangala attracts people from all over India and the world. Our companions appreciate the multicultural environment — and they know how to make a guest feel welcome, no matter where you're from.",
        },
        {
          title: "Modern Lifestyle",
          body:
            "Excellent connectivity, modern apartments, contemporary amenities. Our companions understand this lifestyle — and they fit into your busy schedule without missing a beat.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Services",
      title: "Our Koramangala Services — Built for Your Evening",
      body:
        "We offer comprehensive services tailored to the Koramangala lifestyle. From business meetings and networking events to food tours and nightlife exploration — our companions are versatile and know the area's offerings inside out.",
      ...sectionPhoto(korSections, 1),
      bullets: [
        {
          title: "Dinner Companionship",
          body: "Elegant company at Koramangala's best restaurants.",
        },
        {
          title: "Event Attendance",
          body: "Business meetups, networking events, and private parties.",
        },
        {
          title: "Food Tours",
          body: "Explore the neighbourhood's famous food scene with someone who knows it.",
        },
        {
          title: "Private Meetings",
          body: "Discreet in-room evenings at your hotel or residence.",
        },
      ],
      bodyRich: buildServicesHighlightRich("Koramangala"),
    },
    {
      variant: "dark",
      eyebrow: "Coverage",
      title: "Popular Koramangala Destinations — Where the Night Begins",
      body:
        "Every block has its own rhythm — from startup offices to late-night bars. Our desk covers all of them with the same discreet standard.",
      ...sectionPhoto(korSections, 2),
      subsections: [
        {
          title: "Koramangala 5th Block",
          body: "The heart of food and nightlife.",
        },
        {
          title: "Koramangala 1st Block",
          body: "Home to tech companies and startups.",
        },
        {
          title: "Koramangala 6th Block",
          body: "Popular for cafés and restaurants.",
        },
        {
          title: "Koramangala 3rd Block",
          body: "Shopping and entertainment options.",
        },
        {
          title: "Koramangala 4th Block",
          body: "Residential and commercial mix.",
        },
        {
          title: "Koramangala 7th Block",
          body: "Emerging area with new cafés and bars.",
        },
      ],
      bodyRich: buildCoverageHubRich("Koramangala"),
    },
    {
      variant: "beige",
      eyebrow: "Why us",
      title: "Why Choose Our Escorts in Koramangala",
      body: "We built our Koramangala desk for founders, creatives and travellers who expect polish in public and privacy behind closed doors.",
      ...sectionPhoto(korSections, 3),
      subsections: [
        {
          title: "Local Knowledge",
          body:
            "Our companions know Koramangala well — the best restaurants, the quietest bars, the most discreet hotels. Let her guide the evening.",
        },
        {
          title: "Cultural Understanding",
          body:
            "We understand the area's diverse culture — and we help you explore it. From conversation to a well-paced evening, she fits right in.",
        },
        {
          title: "Professional Standards",
          body:
            "We maintain high standards suitable for the area's professional environment — while meeting the expectations of a discreet booking.",
        },
        {
          title: "Flexible Scheduling",
          body:
            "From business hours to late-night outings — we accommodate every schedule. Book when you're ready. Arrival is confirmed with the desk.",
        },
        {
          title: "Privacy Protection",
          body:
            "Your confidentiality is our priority in this busy neighbourhood. No stored files. No follow-up calls. No traces.",
        },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Nightlife",
      title: "Koramangala's Electric Nightlife — Where the Party Never Stops",
      body:
        "Koramangala has earned a reputation as one of Bangalore's nightlife hubs — bars, clubs, and entertainment venues for every taste and budget. The area's energetic crowd has created a demand for evenings that keep going until the early hours. Underground clubs. Rooftop bars with stunning city views. Craft beer breweries. Wine bars hosting tastings. The area's diverse crowd ensures there's always something happening. Companions can join a planned dinner or a later hotel outcall, with timing confirmed by the desk.",
      ...sectionPhoto(korSections, 4),
    },
    {
      variant: "beige",
      eyebrow: "Pubs & bars",
      title: "Trendy Pubs and Bars in Koramangala",
      body: "Start with a drink somewhere lively — continue somewhere private if you wish. These venues set the tone for a well-planned evening with a companion.",
      ...sectionPhoto(korSections, 5),
      subsections: [
        {
          title: "Toit",
          body:
            "A landmark in Koramangala — fresh, locally brewed beers and wood-fired pizzas. Industrial-chic design and a rooftop setting. A comfortable start to an evening gathering with a companion.",
        },
        {
          title: "Social",
          body:
            "Creative cocktails and well-regarded food. A relaxed atmosphere perfect for conversation. Live music and special events that attract an energetic crowd.",
        },
        {
          title: "Plan B",
          body:
            "A lively local favourite. Energetic atmosphere, great music, affordable drinks. Themed nights and special events that keep the evening going until late.",
        },
        {
          title: "Brewsky",
          body:
            "Fresh, locally brewed beers. Rooftop setting with a great view of the Koramangala skyline. Beer tasting events and live performances — an easy setting for a companion evening.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Entertainment",
      title: "Party Scene and Entertainment — Where Koramangala Lets Loose",
      body:
        "Koramangala's party scene is well known — venues that host the city's most exciting events. International DJs. Live music performances. Themed parties that attract crowds from across Bangalore and beyond. Weekend parties feature special performances, themed events, and exclusive gatherings. The area's central location and variety of venues ensure there's always something happening — from intimate gatherings to large-scale events. A companion can join as a plus-one, with later hotel coordination handled privately by the desk.",
      ...sectionPhoto(korSections, 6),
    },
    {
      variant: "dark",
      eyebrow: "Hotels",
      title: "Luxury Hotels and Accommodations in Koramangala",
      body:
        "Koramangala is home to excellent hotels for business and leisure travellers — modern amenities and services perfect for both work and relaxation.",
      ...sectionPhoto(korSections, 7),
      subsections: [
        {
          title: "Vivanta by Taj Koramangala",
          body:
            "Modern comfort with excellent facilities. The hotel's restaurants and bars provide great options for dining and socialising — with discreet hotel outcall available nearby.",
        },
        {
          title: "Holiday Inn Express Koramangala",
          body:
            "A popular choice for business travellers. Comfortable accommodations with modern amenities. Convenient for work, entertainment, and discreet outcall.",
        },
        {
          title: "Treebo Trend Koramangala",
          body:
            "Budget-friendly, clean, and comfortable. Convenient for exploring the area's nightlife and entertainment options — and for a quiet night in.",
        },
        {
          title: "FabHotel Koramangala",
          body:
            "A popular choice for budget-conscious travellers. Comfortable accommodations with modern amenities. Convenient for both work and entertainment.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Social scene",
      title: "Cultural Events and Social Scene — Where Connections Begin",
      body:
        "Koramangala's cultural scene reflects its diverse international community. Cultural events, food festivals, and social gatherings bring people together — useful context if you want a companion for a public evening. Many restaurants and venues organise wine tastings, cooking classes, and cultural performances. Popular among locals and expats — a vibrant social scene that's always evolving.",
    },
    {
      variant: "dark",
      eyebrow: "Book now",
      title: "Getting Started — One Message. One Companion. Zero Complications.",
      body:
        "Contacting us is simple and confidential. Tell us your preferences, your schedule, and your specific needs — we'll ensure the best possible experience. Our team is available 24/7 to assist with bookings and answer any questions. Whether you're a tech professional, an entrepreneur, or someone exploring the area — we're here to help you make meaningful connections in the heart of Koramangala. No forms. No awkward questions. Just a direct conversation with the desk.",
      bodyRich: buildBookNowHighlightRich("Koramangala"),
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
        { label: "Koramangala", value: "Blocks 1–7" },
        { label: "HSR Layout", value: "5 km" },
        { label: "BTM Layout", value: "6 km" },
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
        "Networking Events",
        "Food Tours",
        "Private Meetings",
        "Nightlife Dates",
        "Hotel Outcall",
      ],
    },
  ],
  finalCta: {
    title: "Getting Started — One Message. One Companion. Zero Complications.",
    body:
      "Tell us your preferences, schedule and hotel or residence details. Our Koramangala desk confirms availability privately — 24/7 on WhatsApp.",
  },
  seo: {
    title: "Koramangala Escorts | Verified Russian Companions & Loft Outcall",
    description:
      "Koramangala evenings with verified Russian companions — dinner dates, rooftop plans and discreet serviced-apartment outcall. Fluent, professional, and quietly coordinated.",
    keywords:
      "Koramangala escorts, Russian escorts Koramangala, foreign companions Koramangala, hotel outcall Koramangala, discreet escorts Bangalore",
    robots: "index, follow",
  },
};
