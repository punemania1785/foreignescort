import { Building2, Clock, Globe, MapPin, Phone, Star } from "lucide-react";
import { NUNGAMBAKKAM_PAGE_IMAGES } from "@/constants/profileImages";
import type { CityAreaImage, CityAreaPageConfig } from "./types";

const NUNGAMBAKKAM_SLUG = "nungambakkam-russian-escorts";
const HOMEPAGE = "/";
const TN_SLUG = "t-nagar-russian-escorts";
const ADYAR_SLUG = "adyar-russian-escorts";
const GUINDY_SLUG = "guindy-russian-escorts";

const nbSections = NUNGAMBAKKAM_PAGE_IMAGES.sections;

function sectionPhoto(sections: CityAreaImage[], index: number) {
  const item = sections[index];
  return { image: item.src, imageAlt: item.alt };
}

export const NUNGAMBAKKAM_AREA_PAGE: CityAreaPageConfig = {
  slug: NUNGAMBAKKAM_SLUG,
  city: "Chennai",
  areaName: "Nungambakkam",
  areaShortName: "Nungambakkam",
  parentHubSlug: NUNGAMBAKKAM_SLUG,
  parentHubLabel: "Chennai",
  parentHubHref: "/#locations",
  pageClass: "city-area-page--nungambakkam",
  heroImage: NUNGAMBAKKAM_PAGE_IMAGES.hero.src,
  heroImageAlt: NUNGAMBAKKAM_PAGE_IMAGES.hero.alt,
  rosterImages: NUNGAMBAKKAM_PAGE_IMAGES.roster,
  heroEyebrow: "Central Chennai · Anna Salai & luxury hotels",
  heroTitle: "Russian Escorts in Nungambakkam, Chennai",
  heroIntro:
    "Nungambakkam blends upscale hotels, stylish dining, boutiques, and cultural spots in the heart of Chennai. Browse Russian escort profiles in Nungambakkam with clear listings, hotel context, and respectful communication before you plan an evening.",
  introTitle: "Profiles, Portal & Central Chennai Evenings",
  introBody: [],
  introRich: [
    [
      {
        text:
          "Nungambakkam is one of Chennai's well-known neighbourhoods, offering a mix of upscale hotels, stylish restaurants, cafés, boutiques, and cultural attractions. Its central location makes it convenient for visitors who want to explore the city, enjoy an evening out, or discover new places to relax.",
      },
    ],
    [
      {
        text: "If you are looking for ",
      },
      { text: "Russian escort listings in Nungambakkam", href: `/${NUNGAMBAKKAM_SLUG}` },
      {
        text:
          ", Chennai, Foreign Escort provides a starting point for browsing location-based profiles. Reviewing available information, communicating clearly, and confirming arrangements in advance can help you make informed decisions.",
      },
    ],
    [
      {
        text:
          "Whether your interest is romantic companionship, an enjoyable social evening, or discovering local hospitality, choosing an experience that respects everyone's preferences is important. Nearby: ",
      },
      { text: "T Nagar escorts", href: `/${TN_SLUG}` },
      { text: ", " },
      { text: "Adyar escorts", href: `/${ADYAR_SLUG}` },
      { text: ", and " },
      { text: "Guindy escorts", href: `/${GUINDY_SLUG}` },
      { text: "." },
    ],
  ],
  sections: [
    {
      variant: "dark",
      eyebrow: "Nungambakkam listings",
      title: "Browse Profiles With Informed Expectations",
      body:
        "When exploring companionship listings in Nungambakkam, review descriptions, photographs, location details, and contact methods before you message. Clear communication helps prevent misunderstandings and keeps arrangements comfortable for everyone involved.",
      ...sectionPhoto(nbSections, 0),
      leftAside: {
        heading: "Central Chennai concierge",
        body:
          "Taj Coromandel, The Park, and Anna Salai residences — share your preferred time and property on WhatsApp. We help you compare profiles and confirm practical details before you travel.",
        ctaLabel: "Enquire in Nungambakkam",
        highlights: [
          { label: "Typical ETA", value: "20–30 min from airport" },
          { label: "Peak demand", value: "7 PM – 1 AM" },
          { label: "Key stays", value: "Taj · The Park" },
          { label: "Desk", value: "WhatsApp · 24/7" },
        ],
      },
    },
    {
      variant: "pink",
      eyebrow: "Companionship",
      title: "Romantic Companionship Experiences in Nungambakkam",
      body:
        "Romantic companionship is often about enjoying meaningful conversations, sharing interests, and spending quality time together. Nungambakkam offers a welcoming setting for adults who appreciate good food, relaxed surroundings, and opportunities to explore Chennai.",
      ...sectionPhoto(nbSections, 1),
      subsections: [
        {
          title: "Discover romance, chemistry, and connection",
          body:
            "Chemistry often develops through conversation, shared interests, and a genuine appreciation of another person's company. Romance can be as simple as enjoying dinner together, discovering a new café, or sharing an interesting conversation.",
        },
        {
          title: "Enjoy intimate evenings and memorable moments",
          body:
            "Nungambakkam has restaurants, cafés, shopping destinations, and hotels for different occasions. Consider atmosphere, location, travel time, and preferences. Discuss expectations respectfully and remember that consent and personal boundaries always matter.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Occasions",
      title: "Russian Companions for Special Occasions",
      body:
        "Special occasions provide an opportunity to create positive memories, whether you are celebrating a birthday, marking an achievement, or simply planning an evening away from your usual routine.",
      subsections: [
        {
          title: "Review listings thoughtfully",
          body:
            "When browsing Russian escort listings in Nungambakkam, review profile information and contact details carefully. Ask relevant questions if anything is unclear, and confirm availability before making plans.",
        },
        {
          title: "Realistic expectations",
          body:
            "Avoid relying solely on promotional descriptions. A thoughtful approach, realistic expectations, and respectful communication can help prevent misunderstandings and make arrangements more comfortable for everyone.",
        },
      ],
      bodyRich: [
        { text: "Compare " },
        { text: "Russian escorts Nungambakkam", href: `/${NUNGAMBAKKAM_SLUG}` },
        { text: " on this guide before you contact anyone." },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Online portal",
      title: "Explore the Russian Escort Portal in Nungambakkam",
      body:
        "Finding relevant local listings is easier when information is organised in one place. Foreign Escort serves as an online portal where visitors can explore location-based profiles, review available descriptions, and learn more about companionship options in Nungambakkam, Chennai.",
      subsections: [
        {
          title: "Why use an online escort portal?",
          body:
            "Location-based browsing for Nungambakkam and nearby neighbourhoods; profile information to review before you enquire; convenient access at a time that suits you; and space to confirm expectations before making arrangements.",
        },
        {
          title: "How to browse Foreign Escort listings",
          body:
            "Visit Foreign Escort and navigate to the relevant location page. Read available profiles, check the information provided, and use the stated contact method if you need clarification. Verify important details independently, be cautious about suspicious payment requests, and ensure that any arrangements are lawful and consensual.",
        },
      ],
      bullets: [
        {
          title: "Location-based browsing",
          body: "Explore listings relevant to Nungambakkam and nearby Chennai neighbourhoods.",
        },
        {
          title: "Profile information",
          body: "Review descriptions and details before making an enquiry.",
        },
        {
          title: "Privacy awareness",
          body: "Protect personal information and use sensible precautions when communicating online.",
        },
      ],
      bodyRich: [
        {
          text:
            "Before contacting a profile, review the details carefully and confirm availability, location, and any relevant arrangements directly. Privacy, accurate descriptions, respectful communication, and informed decisions matter when using online listings.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Hotels",
      title: "Luxury Hotels and Romantic Stays in Nungambakkam",
      body:
        "Nungambakkam and its surrounding areas offer several accommodation options, from upscale hotels to comfortable city stays. Compare properties based on location, room facilities, dining options, and budget when planning a special visit to Chennai.",
      ...sectionPhoto(nbSections, 2),
      subsections: [
        {
          title: "Taj Coromandel",
          body:
            "An established hospitality property with dining and accommodation facilities on Anna Salai. Check the official website for current room rates, amenities, availability, and booking conditions.",
        },
        {
          title: "The Park Chennai",
          body:
            "A well-known city hotel with dining and guest services near Nungambakkam. Review facilities, check-in requirements, and guest policies on official channels before you book.",
        },
        {
          title: "Visitor policies",
          body:
            "If you plan to receive a visitor, confirm the property's rules directly and follow its identification and registration procedures. Planning ahead can help you enjoy a comfortable stay without unnecessary confusion.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Dining",
      title: "Romantic Dining and Evening Experiences in Chennai",
      body:
        "A good meal and a welcoming atmosphere can make an evening feel special. Nungambakkam has restaurants serving Indian and international cuisines, as well as cafés suited to relaxed conversations and casual meetings.",
      subsections: [
        {
          title: "Refined dining options",
          body:
            "Explore hotel restaurants or established local dining venues. Consider the menu, ambience, location, and price range before choosing a place.",
        },
        {
          title: "First meetings",
          body:
            "If you are meeting someone for the first time, a public restaurant or café can be a convenient option. Make a reservation when needed and confirm the meeting time beforehand.",
        },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Connection",
      title: "Sensual Companionship and Meaningful Conversations",
      body:
        "Attraction and companionship are personal experiences, and everyone has different expectations. Some people value engaging conversations and shared interests, while others enjoy dressing up for dinner or exploring new places together.",
      subsections: [
        {
          title: "Honest communication",
          body:
            "Discuss expectations clearly, listen to the other person's preferences, and avoid making assumptions based on a profile or appearance.",
        },
        {
          title: "Verify arrangements",
          body:
            "For visitors browsing Russian escort listings in Nungambakkam, verify information and understand the details of any proposed arrangement. All interactions should involve consenting adults who feel free to express their preferences and boundaries.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Privacy",
      title: "Privacy, Comfort, and Mutual Respect",
      body:
        "Privacy is important when browsing online listings and communicating with other adults. Share only the information necessary for an arrangement, and never provide passwords, banking credentials, or sensitive financial details to an unverified contact.",
      subsections: [
        {
          title: "Stay cautious",
          body:
            "Be cautious about unusual advance-payment requests, pressure tactics, and suspicious links. Confirm relevant details through appropriate communication channels before making commitments.",
        },
        {
          title: "Respect boundaries",
          body:
            "Everyone should be able to decline an invitation or change their mind without pressure. Clear communication, mutual consent, and consideration are essential to a positive experience.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Local area",
      title: "Explore Nearby Attractions Around Nungambakkam",
      body:
        "Nungambakkam is well positioned for exploring several Chennai attractions. Visitors can discover local boutiques, cafés, shopping areas, and cultural destinations while enjoying the neighbourhood's urban atmosphere.",
      ...sectionPhoto(nbSections, 3),
      subsections: [
        {
          title: "Landmarks and neighbours",
          body:
            "Valluvar Kottam is a notable landmark in Chennai, while nearby areas such as T. Nagar, Thousand Lights, and Egmore offer additional shopping, dining, and sightseeing options.",
        },
        {
          title: "Plan travel time",
          body:
            "Check distances and travel times in advance. Chennai traffic can vary considerably depending on the time of day, so allowing extra time can make your plans more convenient.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "FAQ",
      title: "Frequently Asked Questions About Russian Escorts in Nungambakkam",
      body: "Quick answers about browsing listings, local convenience, and hotels in central Chennai.",
      subsections: [
        {
          title: "Where can I find Russian escort listings in Nungambakkam?",
          body:
            "Browse location-based profiles on Foreign Escort and review the information provided. Verify details independently before making arrangements.",
        },
        {
          title: "What makes Nungambakkam a popular destination?",
          body:
            "Central location, hotels, restaurants, cafés, boutiques, and access to several city attractions.",
        },
        {
          title: "Are there luxury hotels in Nungambakkam?",
          body:
            "Taj Coromandel and The Park Chennai are two established hotels worth researching. Check their official websites for current facilities, rates, and booking details.",
        },
        {
          title: "How can I choose a suitable companionship listing?",
          body:
            "Review the profile carefully, confirm relevant details, and communicate clearly about expectations. Be cautious of misleading claims or suspicious payment requests.",
        },
        {
          title: "How can I respect privacy and personal boundaries?",
          body:
            "Share personal information carefully, communicate politely, and respect each person's decisions. Consent must be voluntary and can be withdrawn at any time.",
        },
      ],
    },
  ],
  sidebar: [
    {
      type: "rows",
      title: "Nungambakkam desk",
      icon: Clock,
      rows: [
        { label: "Availability", value: "24/7 enquiries" },
        { label: "Peak hours", value: "7 PM – 1 AM" },
        { label: "Business travel", value: "High demand" },
      ],
    },
    {
      type: "rows",
      title: "Coverage",
      icon: MapPin,
      rows: [
        { label: "Anna Salai", value: "Hotel corridor" },
        { label: "T. Nagar", value: "Nearby · 10–20 min" },
        { label: "Egmore", value: "North · 15–25 min" },
        { label: "Thousand Lights", value: "Adjacent" },
      ],
    },
    {
      type: "rows",
      title: "Hotels to research",
      icon: Building2,
      rows: [
        { label: "Taj Coromandel", value: "Anna Salai" },
        { label: "The Park", value: "Nungambakkam" },
        { label: "Taj Club House", value: "Nearby" },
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
        "Location-based Nungambakkam profiles",
        "Review before you message",
        "Hotel & dinner coordination",
        "Russian & international roster",
        "Discreet Anna Salai outcall",
        "Special occasion companionship",
      ],
    },
    {
      type: "list",
      title: "Popular services",
      icon: Star,
      items: [
        "Five-star hotel outcall",
        "Dinner & café dates",
        "Overnight stays",
        "Event plus-one",
        "Private residence visits",
        "Executive travel companionship",
      ],
    },
  ],
  finalCta: {
    title: "Plan your Nungambakkam evening with clarity",
    body:
      "Share your preferred hotel or neighbourhood, timing, and the kind of companionship you have in mind. Our desk helps you review portal listings, confirm practical details, and keep communication respectful and private.",
  },
  seo: {
    title: "Find Russian Escorts in Nungambakkam, Chennai",
    description:
      "Explore Russian escort profiles in Nungambakkam, Chennai, and discover companionship options for relaxed evenings, special occasions, and memorable moments.",
    keywords:
      "Russian Escorts in Nungambakkam, Russian escorts Chennai, Nungambakkam escort listings, hotels in Nungambakkam, romantic dining Chennai",
  },
};
