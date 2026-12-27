import { Clock, MapPin, Phone, Star } from "lucide-react";
import { WHITEFIELD_PAGE_IMAGES } from "@/constants/profileImages";
import type { CityAreaImage, CityAreaPageConfig } from "./types";
import {
  buildAreaIntroRich,
  buildBookNowHighlightRich,
  buildCoverageHubRich,
  buildSamePageSectionRich,
  buildServicesHighlightRich,
} from "./bangaloreAreaSeoRich";

const WHITEFIELD_SLUG = "whitefield-russian-escorts";

const wfSections = WHITEFIELD_PAGE_IMAGES.sections;

function sectionPhoto(sections: CityAreaImage[], index: number) {
  const item = sections[index];
  return { image: item.src, imageAlt: item.alt };
}

export const WHITEFIELD_AREA_PAGE: CityAreaPageConfig = {
  slug: WHITEFIELD_SLUG,
  city: "Bangalore",
  areaName: "Whitefield",
  areaShortName: "Whitefield",
  parentHubSlug: "russian-escorts-in-bangalore",
  parentHubLabel: "Bangalore",
  heroImage: WHITEFIELD_PAGE_IMAGES.hero.src,
  heroImageAlt: WHITEFIELD_PAGE_IMAGES.hero.alt,
  rosterImages: WHITEFIELD_PAGE_IMAGES.roster,
  heroEyebrow: "Whitefield · Tech Hub",
  heroTitle: "Whitefield Escorts — Verified Escorts for Bangalore's Tech Hub",
  heroIntro:
    "Whitefield runs on late nights and long hours. Bangalore's tech hub is home to professionals who value discreet company after work. Our verified independent Russian companions are here for that. Whether you're wrapping up a shift at ITPL, staying in a Marriott suite, or in a serviced apartment off Whitefield Main Road — the desk coordinates arrival to you. Discreet. Professional. Private. Clear booking, verified profiles, and an evening that stays between you and your companion.",
  introTitle: "About Whitefield — Where Tech Meets Company",
  introBody: [],
  hideIntroHubFooter: true,
  introRich: buildAreaIntroRich(
    "Whitefield",
    "Whitefield is the centre of Bangalore's technology corridor — IT companies, international offices, and modern towers. Tech executives, business travellers, and residents who value a well-planned evening — our ",
  ),
  sections: [
    {
      variant: "dark",
      eyebrow: "Whitefield",
      title: "What Makes Whitefield Special — And Why Our Companions Stand Out",
      body:
        "Whitefield attracts intelligent, ambitious people who value quality conversation and quality company. Our companions match that energy — polished in public, discreet in private.",
      bodyRich: buildSamePageSectionRich("Whitefield", WHITEFIELD_SLUG),
      ...sectionPhoto(wfSections, 0),
      leftAside: {
        heading: "Same-day hotel outcall in Whitefield",
        body:
          "Marriott, Vivanta, Holiday Inn Express and serviced apartments near ITPL — message us with your location and preferred time. We confirm companion availability and discreet arrival on WhatsApp.",
        ctaLabel: "Book in Whitefield",
        highlights: [
          { label: "Typical ETA", value: "35–50 min" },
          { label: "Peak demand", value: "6 PM – 11 PM" },
          { label: "Hotels we cover", value: "Marriott · Vivanta · Leela" },
          { label: "Booking desk", value: "WhatsApp · 24/7" },
        ],
      },
      subsections: [
        {
          title: "Tech Hub Atmosphere",
          body:
            "Whitefield's tech environment attracts intelligent, ambitious people who value quality conversation — and quality company. Our companions are well-educated, well-spoken, and know how to hold a conversation about technology, business, and current affairs. They keep the evening composed from dinner through a discreet hotel arrival.",
        },
        {
          title: "Modern Amenities",
          body:
            "The area has excellent restaurants, shopping centres, and entertainment venues. We can recommend and arrange company for the best places in Whitefield — from fine dining to casual cafés. Overnight stays can be confirmed in advance with the desk.",
        },
        {
          title: "Convenient Location",
          body:
            "Whitefield's strategic location makes it easily accessible from anywhere in Bangalore. Whether you're in a hotel, your own place, or need someone to meet you at a specific location — we ensure punctual, reliable, and discreet service.",
        },
        {
          title: "Professional Environment",
          body:
            "Many of our clients in Whitefield are business professionals who value discretion above all. Our companions understand the importance of privacy — no names, no records, no traces. The evening stays private.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Services",
      title: "Our Whitefield Services — Tailored to Your Evening",
      body:
        "We offer a range of services built around the Whitefield lifestyle. From business dinners and corporate events to casual outings and private meetings — our companions are versatile, adaptable, and always ready.",
      ...sectionPhoto(wfSections, 1),
      bodyRich: buildServicesHighlightRich("Whitefield"),
      bullets: [
        {
          title: "Dinner Companionship",
          body: "Elegant company for five-star dining and social evenings.",
        },
        {
          title: "Event Attendance",
          body: "Corporate galas, product launches, and private parties.",
        },
        {
          title: "Travel Companionship",
          body: "Weekend getaways and outstation trips.",
        },
        {
          title: "Private Meetings",
          body: "Discreet in-room evenings at your hotel or residence.",
        },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Why us",
      title: "Why Choose Our Companions in Whitefield",
      body: "We built our Whitefield desk for executives, travellers and residents who expect professionalism and discretion.",
      bodyRich: buildCoverageHubRich("Whitefield"),
      ...sectionPhoto(wfSections, 2),
      subsections: [
        {
          title: "Local Knowledge",
          body:
            "Our companions know Whitefield well — the best restaurants, the quietest bars, the most discreet hotels. Let her guide the evening.",
        },
        {
          title: "Professional Standards",
          body:
            "We maintain the highest standards of service and professionalism — matching the area's business environment while meeting the expectations of a discreet booking.",
        },
        {
          title: "Flexible Scheduling",
          body:
            "We understand tech industry schedules — late nights, early mornings, and everything in between. Book when you're ready. Arrival is confirmed with the desk.",
        },
        {
          title: "Absolute Discretion",
          body:
            "Your privacy is our priority — especially in a professional environment like Whitefield. No stored files. No follow-up calls. No traces.",
        },
        {
          title: "Quality Companions",
          body:
            "Our Whitefield roster consists of educated, well-spoken companions who can engage in meaningful conversation and keep a private evening composed.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Nightlife",
      title: "Whitefield's Vibrant Nightlife — Where the Night Begins",
      body:
        "Whitefield has grown into one of Bangalore's more active nightlife destinations. The tech-savvy crowd has created a demand for sophisticated venues that suit both work and leisure. Rooftop bars with city views. Clubs playing current electronic music. Intimate lounges suited to conversation. The nightlife here reflects the international mindset of the tech community — craft beer breweries, wine bars, dance clubs, and quieter corners for a drink. Many venues host live music, DJ nights, and themed parties that attract locals and expats alike. Companions can join a planned dinner or a later hotel outcall, with timing confirmed by the desk.",
      ...sectionPhoto(wfSections, 3),
    },
    {
      variant: "dark",
      eyebrow: "Pubs & bars",
      title: "Popular Pubs and Bars in Whitefield",
      body: "Start the evening somewhere lively — continue privately if you wish. These venues set the mood for a well-planned evening with a companion.",
      ...sectionPhoto(wfSections, 4),
      subsections: [
        {
          title: "ITPL Social",
          body:
            "This pub in the heart of ITPL is a favourite among tech professionals. Industrial-chic design, extensive craft beer selection, and a crowd that comes alive in the evenings. A comfortable place to unwind after a long day, with a companion booking available if you wish.",
        },
        {
          title: "Whitefield Social",
          body:
            "Known for creative cocktails and well-regarded food, this pub offers a relaxed atmosphere perfect for conversation. The outdoor seating is particularly popular during Bangalore's pleasant weather — ideal for an evening meetup with a companion.",
        },
        {
          title: "Brewsky",
          body:
            "This microbrewery has gained a loyal following for its fresh, locally brewed beers. The rooftop setting provides a great view of the Whitefield skyline — and the place often hosts beer tasting events and live performances.",
        },
        {
          title: "Plan B",
          body:
            "A lively local favourite, Plan B offers an energetic atmosphere with great music and affordable drinks. Known for themed nights and special events that keep the evening going until late.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Entertainment",
      title: "Party Scene and Entertainment — Where Whitefield Lets Loose",
      body:
        "Whitefield's party scene has evolved to match the tastes of its international community. Regular events range from corporate parties to private celebrations. Many hotels and venues offer event spaces with modern amenities and professional service. Weekend parties often feature international DJs, themed events, and special performances. The crowd appreciates quality music, good company, and well-run evenings. Whether you're looking for a quiet dinner or a later social outing — Whitefield has venues to match. A companion can join as a plus-one, with later hotel coordination handled privately by the desk.",
      ...sectionPhoto(wfSections, 5),
    },
    {
      variant: "dark",
      eyebrow: "Hotels",
      title: "Luxury Hotels and Accommodations in Whitefield",
      body:
        "Whitefield is home to some of Bangalore's finest hotels — catering to business travellers and guests planning a private evening.",
      ...sectionPhoto(wfSections, 6),
      subsections: [
        {
          title: "The Leela Palace Bangalore",
          body:
            "Luxury at its finest. Elegant rooms, fine dining restaurants, and comprehensive spa services. The bars and lounges are popular venues for business meetings — and for a discreet dinner date.",
        },
        {
          title: "ITC Gardenia",
          body:
            "Known for excellent service and beautiful surroundings. A perfect blend of business and leisure. The restaurants and bars are frequented by guests and locals looking for quality dining — and quality company.",
        },
        {
          title: "Vivanta by Taj Whitefield",
          body:
            "Modern comfort with excellent facilities for business and leisure travellers. The restaurants and bars provide great options for dining and socialising — with discreet hotel outcall available nearby.",
        },
        {
          title: "Holiday Inn Express",
          body:
            "A popular choice for business travellers. Comfortable accommodations with modern amenities. Convenient location for both work and entertainment — and for discreet outcall.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Social scene",
      title: "Cultural Events and Social Scene — Where Connections Begin",
      body:
        "Whitefield's cultural scene reflects its diverse international community. Regular cultural events, food festivals, and social gatherings bring people together. These events are useful context if you want a companion for a public evening. Many restaurants and venues organise special events like wine tastings, cooking classes, and cultural performances. Popular among locals and expats alike — a vibrant social scene that's always evolving.",
      ...sectionPhoto(wfSections, 7),
    },
    {
      variant: "dark",
      eyebrow: "Book now",
      title: "Getting Started — One Message. One Companion. Zero Complications.",
      body:
        "Contacting us is simple and confidential. Tell us your preferences, your schedule, and your specific needs — we'll ensure the best possible experience. Our team is available 24/7 to assist with bookings and answer any questions. Whether you're new to Whitefield or a long-time resident — we're here to help you make meaningful connections in this vibrant part of Bangalore. No forms. No awkward questions. Just a direct conversation with the desk.",
      bodyRich: buildBookNowHighlightRich("Whitefield"),
    },
  ],
  sidebar: [
    {
      type: "rows",
      title: "Service Hours",
      icon: Clock,
      rows: [
        { label: "Available", value: "24/7" },
        { label: "Peak Hours", value: "6 PM – 11 PM" },
        { label: "Weekend", value: "All Day" },
      ],
    },
    {
      type: "rows",
      title: "Coverage Area",
      icon: MapPin,
      rows: [
        { label: "Whitefield", value: "Full Area" },
        { label: "ITPL", value: "5 km" },
        { label: "Marathahalli", value: "8 km" },
        { label: "KR Puram", value: "10 km" },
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
        "Business Events",
        "Travel Companionship",
        "Private Meetings",
        "Weekend Outings",
        "Hotel Outcall",
      ],
    },
  ],
  finalCta: {
    title: "Getting Started — One Message. One Companion. Zero Complications.",
    body:
      "Tell us your preferences, schedule and hotel or residence details. Our Whitefield desk confirms availability privately — 24/7 on WhatsApp.",
  },
  seo: {
    title: "Whitefield Escorts | Russian Companions Near ITPL & Marriott",
    description:
      "Verified Russian companions for Whitefield hotels, ITPL timing and discreet villa or residence outcall. Clear coordination, confirmed profiles, and quiet booking.",
    keywords:
      "Whitefield escorts, Russian escorts Whitefield, foreign companions Whitefield, hotel outcall Whitefield, escorts near ITPL, discreet escorts Bangalore",
    robots: "index, follow",
  },
};
