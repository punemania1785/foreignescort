import { Building2, Clock, MapPin, Phone, ShoppingBag, Star } from "lucide-react";
import { VELACHERY_PAGE_IMAGES } from "@/constants/profileImages";
import type { CityAreaImage, CityAreaPageConfig } from "./types";

const VELACHERY_SLUG = "velachery-russian-escorts";
const HOMEPAGE = "/";
const ECR_SLUG = "ecr-russian-escorts";
const OMR_SLUG = "omr-russian-escorts";
const GUINDY_SLUG = "guindy-russian-escorts";
const ADYAR_SLUG = "adyar-russian-escorts";

const velSections = VELACHERY_PAGE_IMAGES.sections;

function sectionPhoto(sections: CityAreaImage[], index: number) {
  const item = sections[index];
  return { image: item.src, imageAlt: item.alt };
}

export const VELACHERY_AREA_PAGE: CityAreaPageConfig = {
  slug: VELACHERY_SLUG,
  city: "Chennai",
  areaName: "Velachery",
  areaShortName: "Velachery",
  parentHubSlug: VELACHERY_SLUG,
  parentHubLabel: "Chennai",
  parentHubHref: "/#locations",
  pageClass: "city-area-page--velachery",
  heroImage: VELACHERY_PAGE_IMAGES.hero.src,
  heroImageAlt: VELACHERY_PAGE_IMAGES.hero.alt,
  rosterImages: VELACHERY_PAGE_IMAGES.roster,
  heroEyebrow: "South Chennai · Phoenix & IT corridor",
  heroTitle: "Russian Escorts in Velachery, Chennai",
  heroIntro:
    "Velachery combines shopping destinations, restaurants, hotels, and strong transport links — a practical base for evenings in south Chennai. Explore Russian escort listings in Velachery with clear profiles, nearby hotel context, and respectful communication before you arrange anything.",
  introTitle: "Profiles, Hotels & Local Evenings in Velachery",
  introBody: [],
  introRich: [
    [
      {
        text:
          "Velachery is a popular neighbourhood in Chennai, known for its shopping destinations, restaurants, hotels, and convenient transport connections. Whether you are exploring the area for a visit or looking for local companionship listings, Velachery offers a variety of places to enjoy a relaxing evening. ",
      },
      { text: "Foreign Escort", href: HOMEPAGE },
      {
        text:
          " helps visitors explore location-based profiles and learn more about available listings.",
      },
    ],
    [
      {
        text:
          "If you are searching for ",
      },
      { text: "Russian escorts in Velachery", href: `/${VELACHERY_SLUG}` },
      {
        text:
          ", Chennai, take time to review profile information, understand the details provided, and communicate clearly before making arrangements. A comfortable experience begins with honest expectations, mutual respect, and consideration for everyone's preferences.",
      },
    ],
    [
      { text: "Nearby guides: " },
      { text: "OMR escorts", href: `/${OMR_SLUG}` },
      { text: ", " },
      { text: "Guindy escorts", href: `/${GUINDY_SLUG}` },
      { text: ", " },
      { text: "Adyar escorts", href: `/${ADYAR_SLUG}` },
      { text: ", and " },
      { text: "ECR listings", href: `/${ECR_SLUG}` },
      { text: "." },
    ],
  ],
  sections: [
    {
      variant: "dark",
      eyebrow: "Velachery listings",
      title: "Browse Listings With Clear Expectations",
      body:
        "When exploring companionship listings in Velachery, review descriptions, photographs, location details, and contact methods before you message. Clear communication from the start helps avoid misunderstandings and keeps the process comfortable for everyone involved.",
      ...sectionPhoto(velSections, 0),
      leftAside: {
        heading: "South Chennai outcall desk",
        body:
          "Phoenix Marketcity, Velachery Main Road hotels, and serviced stays — share your preferred time and property on WhatsApp. We help you compare profiles and confirm practical details before you travel.",
        ctaLabel: "Enquire in Velachery",
        highlights: [
          { label: "Typical ETA", value: "30–40 min from centre" },
          { label: "Peak demand", value: "7 PM – 1 AM" },
          { label: "Key hubs", value: "Phoenix · Main Road" },
          { label: "Desk", value: "WhatsApp · 24/7" },
        ],
      },
      subsections: [
        {
          title: "Verify profile details",
          body:
            "Avoid relying on promotional claims alone. Ask reasonable questions if something is unclear, and confirm that photographs and information are current before making plans.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Companionship",
      title: "Romantic Companionship Experiences in Velachery",
      body:
        "Romantic companionship is often about enjoying someone's company, sharing conversations, and creating pleasant memories together. Velachery offers a convenient setting for adults who enjoy dining out, exploring local attractions, or spending time in a relaxed atmosphere.",
      ...sectionPhoto(velSections, 1),
      subsections: [
        {
          title: "Discover romance, chemistry, and connection",
          body:
            "Chemistry often begins with a simple conversation and a shared interest. Taking time to understand each other's preferences can make interactions feel more natural. Romantic experiences do not always require elaborate plans — a relaxed dinner or an evening exploring Chennai can create opportunities to connect.",
        },
        {
          title: "Enjoy intimate evenings and memorable moments",
          body:
            "Velachery has restaurants, cafés, shopping areas, and entertainment venues for different occasions. Consider location, atmosphere, travel time, and everyone's preferences. Discuss expectations beforehand; mutual consent and respect for personal choices help establish a comfortable experience.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Occasions",
      title: "Russian Companions for Special Occasions",
      body:
        "Special occasions can be an opportunity to enjoy good company and create positive memories. Whether you are planning a birthday dinner, celebrating an achievement, or arranging a social outing, the right setting can make the occasion feel more personal.",
      subsections: [
        {
          title: "Read listings carefully",
          body:
            "When browsing Russian escort listings in Velachery, read the available descriptions and confirm relevant details before making plans. Every arrangement should be voluntary and respectful, with clear expectations to prevent misunderstandings.",
        },
        {
          title: "Platform note",
          body:
            "Foreign Escort provides a platform for exploring location-specific listings. Visitors should verify profile details independently and approach every interaction with courtesy and realistic expectations.",
        },
      ],
      bodyRich: [
        { text: "Compare " },
        { text: "Russian escorts Velachery", href: `/${VELACHERY_SLUG}` },
        { text: " profiles before you contact anyone." },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Hotels",
      title: "Hotels and Luxury Stays Near Velachery, Chennai",
      body:
        "Velachery offers convenient access to shopping centres, restaurants, and accommodation for short visits or relaxed evenings. When comparing hotels, consider room comfort, amenities, transport connections, and proximity to your preferred destinations. Check rates and availability directly with each property.",
      ...sectionPhoto(velSections, 2),
      subsections: [
        {
          title: "Romantic hotels for a special evening",
          body:
            "A romantic evening often begins with a comfortable setting and thoughtful planning. Before making a reservation, check facilities, check-in requirements, and visitor policies. If another adult will be joining you, confirm that the hotel permits visitors and follow its registration rules.",
        },
        {
          title: "The Westin Chennai Velachery",
          body:
            "Premium rooms, dining, spa, and pool on Velachery Main Road — worth researching for an upscale stay. Confirm current rates and guest policies on the hotel's official channels.",
        },
        {
          title: "Four Points by Sheraton Chennai, Velachery",
          body:
            "Modern accommodation on the Velachery–Tambaram Main Road with on-site dining and convenient transport links. Review facilities and booking terms before you reserve.",
        },
        {
          title: "BOULEVARD by Design Hotel Chennai",
          body:
            "Boutique-style stay within Phoenix Marketcity — practical if you want shopping, dining, and accommodation close together on Velachery Main Road.",
        },
        {
          title: "Hotel Dhans",
          body:
            "Straightforward option on the Taramani–Velachery Link Road for visitors who want everyday amenities and a practical base in the area.",
        },
      ],
      bodyRich: [
        {
          text:
            "These properties are options to research, not endorsements of any particular guest arrangement. Confirm current rates, availability, and visitor policies directly with each hotel before booking.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Dining",
      title: "Romantic Dining and Evening Experiences",
      body:
        "A pleasant dining experience can be a simple way to make an evening special. Velachery has restaurants and cafés offering a range of cuisines, so you can choose a setting that suits your preferences and budget.",
      subsections: [
        {
          title: "Plan dinner thoughtfully",
          body:
            "Consider atmosphere, menu, location, and availability. If you are meeting someone, choosing a convenient public venue can make the first meeting more comfortable.",
        },
        {
          title: "Relaxing hotel experiences",
          body:
            "A memorable evening can be as simple as sharing dinner, enjoying a comfortable setting, and spending time in good company. For a special occasion, check menus in advance and reserve if needed. Compare accommodation and check-in requirements before confirming an overnight stay.",
        },
        {
          title: "Explore Chennai beyond Velachery",
          body:
            "Beyond dining, Chennai offers entertainment and leisure options. Planning an outing around shared interests can make the experience more enjoyable and memorable.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Connection",
      title: "Sensual Companionship and Meaningful Conversations",
      body:
        "Attraction and companionship mean different things to different people. For some, a pleasant connection begins with humour and conversation; for others, it involves shared interests and a relaxed social atmosphere.",
      subsections: [
        {
          title: "Comfort and respect",
          body:
            "The most important part of any interaction is that both adults feel comfortable and respected. Discuss expectations honestly, respect personal boundaries, and never assume that a listing implies consent to any particular activity.",
        },
        {
          title: "Stay cautious online",
          body:
            "When exploring online profiles, take time to verify the information provided. Be cautious about unusual payment requests or pressure to share private information.",
        },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Privacy",
      title: "Privacy, Comfort, and Mutual Respect",
      body:
        "Privacy matters when browsing online listings and communicating with other adults. Use sensible precautions when sharing personal details, and avoid sending passwords, banking credentials, or unnecessary sensitive information.",
      subsections: [
        {
          title: "Before you meet",
          body:
            "Confirm the location and relevant details through an appropriate communication channel. If anything feels suspicious or coercive, reconsider the arrangement.",
        },
        {
          title: "Respect works both ways",
          body:
            "Every person has the right to set boundaries, change their mind, and decline an arrangement. Clear communication and mutual consent are essential to a safe and respectful experience.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Local area",
      title: "Explore Nearby Attractions Around Velachery",
      body:
        "Velachery is well placed for exploring several parts of Chennai. Visitors may enjoy Phoenix Marketcity, local cafés, or nearby neighbourhoods for dining and entertainment.",
      ...sectionPhoto(velSections, 3),
      subsections: [
        {
          title: "Phoenix Marketcity",
          body:
            "A well-known shopping and entertainment destination in the area — useful for planning an evening around dining and leisure in one location.",
        },
        {
          title: "Adyar, Guindy, and Taramani",
          body:
            "These areas may be convenient depending on your starting point and plans. Check current traffic and travel times before setting out, as journey times can vary throughout the day.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "FAQ",
      title: "Frequently Asked Questions — Listings & Hotels in Velachery",
      body: "Quick answers about browsing Russian escort listings, local convenience, and hotel research in Velachery.",
      subsections: [
        {
          title: "Where can I find Russian escort listings in Velachery?",
          body:
            "Explore location-based listings on Foreign Escort and review available profile information. Confirm the accuracy of details before making arrangements.",
        },
        {
          title: "What makes Velachery a convenient location?",
          body:
            "Shopping centres, restaurants, hotels, and transport connections make it a useful base for exploring different parts of Chennai.",
        },
        {
          title: "Which hotels can I explore in Velachery?",
          body:
            "Options include The Westin Chennai Velachery, Four Points by Sheraton, BOULEVARD by Design Hotel at Phoenix Marketcity, and Hotel Dhans. Compare locations, amenities, and current rates before deciding.",
        },
        {
          title: "How can I check hotel visitor policies?",
          body:
            "Contact the hotel directly before booking and ask about guest registration, identification requirements, and visitor access. Policies differ between properties.",
        },
        {
          title: "How can I choose a suitable companionship listing?",
          body:
            "Read the profile carefully, verify information where possible, and communicate clearly about expectations. Be cautious about misleading claims or unusual payment requests.",
        },
        {
          title: "How can I confirm availability and service details?",
          body:
            "Contact the listing using its stated communication method and confirm relevant details before travelling or making commitments.",
        },
      ],
    },
  ],
  sidebar: [
    {
      type: "rows",
      title: "Velachery desk",
      icon: Clock,
      rows: [
        { label: "Availability", value: "24/7 enquiries" },
        { label: "Peak hours", value: "7 PM – 1 AM" },
        { label: "Weekends", value: "Phoenix & hotel demand" },
      ],
    },
    {
      type: "rows",
      title: "Coverage",
      icon: MapPin,
      rows: [
        { label: "Phoenix Marketcity", value: "Retail hub" },
        { label: "Main Road", value: "Hotels & dining" },
        { label: "Taramani link", value: "Serviced stays" },
        { label: "Guindy", value: "Nearby · 15–25 min" },
      ],
    },
    {
      type: "rows",
      title: "Hotels to research",
      icon: Building2,
      rows: [
        { label: "Westin", value: "Velachery Main Rd" },
        { label: "Four Points", value: "Sheraton · Main Rd" },
        { label: "BOULEVARD", value: "Phoenix Marketcity" },
        { label: "Hotel Dhans", value: "Taramani link" },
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
      title: "Popular in Velachery",
      icon: Star,
      items: [
        "Hotel outcall near Phoenix",
        "Dinner & mall dates",
        "Russian & international profiles",
        "Overnight stays",
        "Special occasion companionship",
        "Discreet residence visits",
      ],
    },
    {
      type: "list",
      title: "Plan your visit",
      icon: ShoppingBag,
      items: [
        "Confirm hotel visitor policy",
        "Allow time for Velachery traffic",
        "Compare profiles before messaging",
        "Book restaurants when busy",
      ],
    },
  ],
  finalCta: {
    title: "Plan your Velachery evening with clarity",
    body:
      "Share your preferred hotel or neighbourhood, timing, and the kind of companionship you have in mind. Our desk helps you review profiles, confirm practical details, and keep communication respectful and private.",
  },
  seo: {
    title: "Russian Escorts in Velachery Chennai | Premium Companions",
    description:
      "Explore Russian escort listings in Velachery, Chennai. Browse profiles, discover nearby hotels, and explore local dining and companionship options for a memorable visit.",
    keywords: "Velachery escorts, Russian escorts Velachery, Westin Velachery companion, Phoenix Marketcity escorts Chennai",
  },
};
