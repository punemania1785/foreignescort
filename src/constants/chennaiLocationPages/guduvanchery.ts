import type { RichTextPart } from "@/lib/richText";
import type { ChennaiLocationPageContent } from "./types";
import { GUDUVANCHERY_PAGE_IMAGES } from "@/constants/profileImages";
import hotelH1 from "@/assets/hotels/h1.jpg";
import hotelH2 from "@/assets/hotels/h2.jpg";
import hotelH3 from "@/assets/hotels/h3.jpg";
import hotelH4 from "@/assets/hotels/h4.jpg";
import hotelH5 from "@/assets/hotels/h5.jpg";
import {
  applySamePageLinkInParagraph,
  buildSeoRichParagraphs,
  getChennaiSeoHighlightConfig,
} from "@/lib/keywordHighlight";

const SLUG = "guduvanchery-russian-escorts";
const SEO_CONFIG = getChennaiSeoHighlightConfig(SLUG)!;

function linkPhraseInParagraph(parts: RichTextPart[], phrase: string, href: string): RichTextPart[] {
  const out: RichTextPart[] = [];
  for (const part of parts) {
    if (part.href) {
      out.push(part);
      continue;
    }
    const idx = part.text.indexOf(phrase);
    if (idx < 0) {
      out.push(part);
      continue;
    }
    if (idx > 0) out.push({ text: part.text.slice(0, idx) });
    out.push({ text: phrase, href });
    const rest = part.text.slice(idx + phrase.length);
    if (rest) out.push({ text: rest });
  }
  return out;
}

function section(
  index: number,
  title: string,
  body: string,
  options?: {
    linkForeignEscortHome?: boolean;
    samePageLink?: { phrase: string; paragraphIndex: number };
  },
) {
  const images = GUDUVANCHERY_PAGE_IMAGES.sections;
  const image = images[index % images.length]?.src ?? GUDUVANCHERY_PAGE_IMAGES.hero.src;
  const paragraphs = body.split(/\n\n+/).filter(Boolean);
  let bodyParagraphsRich = buildSeoRichParagraphs(paragraphs, SEO_CONFIG, SLUG, {
    samePageParagraphIndex: -1,
  });
  if (options?.linkForeignEscortHome && bodyParagraphsRich[0]) {
    bodyParagraphsRich = [
      linkPhraseInParagraph(bodyParagraphsRich[0], "Foreign Escort", "/"),
      ...bodyParagraphsRich.slice(1),
    ];
  }
  if (options?.samePageLink) {
    const { phrase, paragraphIndex } = options.samePageLink;
    bodyParagraphsRich = bodyParagraphsRich.map((parts, i) =>
      i === paragraphIndex ? applySamePageLinkInParagraph(parts, phrase, SLUG) : parts,
    );
  }
  return {
    title,
    body,
    image,
    bodyParagraphsRich,
  };
}

export const GUDUVANCHERY_CHENNAI_PAGE: ChennaiLocationPageContent = {
  slug: "guduvanchery-russian-escorts",
  name: "Guduvanchery",
  shortName: "Guduvanchery",
  areaType: "GST Road · Southern Chennai · Suburban rail corridor",
  heroImage: GUDUVANCHERY_PAGE_IMAGES.hero.src,
  heroTitle: "Discover Russian Escorts in Guduvanchery, Chennai",
  seoKeywordHighlights: true,
  heroParagraphs: [
    "Guduvanchery is a growing residential and commercial locality in the southern Chennai region, with convenient access to GST Road, railway connections, shopping areas, and restaurants. Adults searching for Russian escorts in Guduvanchery, Chennai may be interested in exploring online profiles and local companionship listings.",
    "Foreign Escort provides a starting point for browsing available profiles and reviewing their descriptions. Visitors can compare information, check availability, and communicate directly before making arrangements.",
    "When exploring Russian escort profiles in Guduvanchery, focus on accurate information, clear expectations, and respectful communication. Confirm details before meeting and avoid unverified claims.",
  ],
  skipIntroBand: true,
  skipHeroInternalLinks: true,
  sections: [
    {
      ...section(
        0,
        "Romantic Companionship for Memorable Moments",
        "Romance often comes from thoughtful plans, engaging conversation, and an atmosphere where people feel comfortable. A relaxed dinner, a visit to a café, or a special evening out can create opportunities for adults to enjoy each other's company.\n\nFor people searching for romantic companionship in Guduvanchery, planning an outing around individual preferences can make the experience more enjoyable. Mutual interest, clear communication, and respect for personal boundaries should always guide any arrangement.\n\nVisitors exploring Russian companions in Chennai can review available listings and discuss suitable social plans in advance.",
      ),
      bodyParagraphsRich: [
        [
          {
            text: "Browse Russian escorts in Guduvanchery, Chennai with clear expectations before you read on.",
          },
        ],
        ...buildSeoRichParagraphs(
          "Romance often comes from thoughtful plans, engaging conversation, and an atmosphere where people feel comfortable. A relaxed dinner, a visit to a café, or a special evening out can create opportunities for adults to enjoy each other's company.\n\nFor people searching for romantic companionship in Guduvanchery, planning an outing around individual preferences can make the experience more enjoyable. Mutual interest, clear communication, and respect for personal boundaries should always guide any arrangement.\n\nVisitors exploring Russian companions in Chennai can review available listings and discuss suitable social plans in advance."
            .split(/\n\n+/)
            .filter(Boolean),
          SEO_CONFIG,
          SLUG,
          { samePageParagraphIndex: -1 },
        ),
      ],
    },
    section(
      1,
      "Sensual Charm and Elegant Evening Experiences",
      "A memorable evening can be shaped by an inviting setting, warm conversation, and a little attention to detail. Soft lighting, a carefully chosen restaurant, and a relaxed atmosphere can make an ordinary evening feel special.\n\nAdults searching for sensual companionship near Guduvanchery should communicate their expectations clearly and ensure that all interactions are voluntary and consensual. Personal boundaries and individual choices deserve respect at every stage.\n\nFor those browsing premium companionship listings in Chennai, reviewing profiles and confirming arrangements beforehand helps avoid misunderstandings.",
    ),
    section(
      2,
      "Explore Russian Companion Profiles in Guduvanchery",
      "Finding a suitable profile begins with knowing your preferences. Some visitors may value conversation and social outings, while others may be interested in companionship for a celebration or dinner.\n\nForeign Escort offers a place to explore Russian escort listings in Guduvanchery and related locations around Chennai. Read profile descriptions carefully, verify contact details where possible, and confirm availability before making plans.\n\nIf you are comparing Russian escort profiles near GST Road, consider location, communication, availability, and the terms discussed in advance. Avoid suspicious payment requests and protect your personal information.",
      { linkForeignEscortHome: true, samePageLink: { phrase: "Russian escort profiles near GST Road", paragraphIndex: 2 } },
    ),
    section(
      3,
      "Romantic Dates and Intimate Conversations",
      "An enjoyable date does not need an elaborate itinerary. A relaxed meal, an interesting conversation, or a visit to a welcoming public venue can offer a pleasant change from everyday routines.\n\nFor adults interested in romantic escort experiences in Guduvanchery, it is helpful to agree on the meeting location, timing, costs, and expectations beforehand. Respectful communication can make the experience more comfortable for everyone involved.\n\nNearby areas along GST Road and the southern Chennai corridor offer different dining and leisure options to explore.",
    ),
    section(
      4,
      "Luxury Hotels and Premium Stays Near Guduvanchery",
      "Guduvanchery and the wider GST Road corridor have accommodation options for business travellers, visitors, and people planning a special occasion. Travellers searching for luxury hotels near Guduvanchery, Chennai can compare available facilities, room rates, and guest policies through official hotel websites.\n\nWhen planning a stay, confirm reservation details and visitor requirements directly with the property. Hotel bookings are separate from any companionship listing, and all guests must follow the property's rules.\n\nFor those researching premium accommodation near GST Road, convenient location, verified booking channels, and transparent policies are useful factors to consider.",
    ),
    section(
      5,
      "Fine Dining and Romantic Restaurants Around Guduvanchery",
      "Dining can be a simple way to make an evening more memorable. Guduvanchery and neighbouring areas have restaurants, cafés, and casual dining venues that suit different tastes and occasions.\n\nPeople searching for romantic restaurants near Guduvanchery can explore local options for dinner, coffee, or a relaxed social outing. Check current opening hours and menus before visiting.\n\nFor visitors interested in dinner companionship in Chennai, agreeing on a suitable public venue and confirming plans in advance can help create a pleasant, comfortable experience.",
    ),
    section(
      6,
      "Privacy, Comfort, and Mutual Respect",
      "Clear communication is essential when considering any companionship arrangement. Discuss expectations, agreed costs, availability, and boundaries before meeting. Everyone should feel free to ask questions or decline an arrangement without pressure.\n\nWhen browsing Russian escort services in Guduvanchery, check profile information carefully and be cautious of unrealistic promises or requests for unusual advance payments. Choose a safe meeting location and share personal information only when necessary.\n\nConsent, honesty, and respect are fundamental to every interaction.",
    ),
    section(
      7,
      "Explore Nearby Attractions Around Guduvanchery",
      "Guduvanchery offers access to several southern Chennai destinations, including local shopping areas, restaurants, and attractions along the GST Road corridor. Depending on your interests, you can plan a casual outing, explore nearby neighbourhoods, or enjoy a meal before returning home.\n\nFor people searching for places to visit near Guduvanchery, Chennai, checking travel times and local opening hours can help make the day more convenient.\n\nThese local experiences can complement a broader guide to companionship options and accommodation in the area.",
    ),
    section(
      8,
      "Find Your Preferred Companion in Guduvanchery",
      "Choosing a suitable listing involves more than searching by location. Review profile details, communicate respectfully, confirm availability, and discuss expectations before making a decision.\n\nForeign Escort provides a starting point for exploring Russian escort profiles in Guduvanchery, Chennai, alongside related local listings. Whether your interest is conversation, a social outing, or dinner companionship, prioritise transparency, safety, and mutual respect.",
    ),
  ],
  hotels: {
    layout: "showcaseOnMd",
    introEyebrow: "Where to stay",
    title: "Luxury Hotels and Premium Stays Near Guduvanchery",
    image: hotelH5,
    paragraphs: [
      "Guduvanchery and the wider GST Road corridor have accommodation options for business travellers, visitors, and people planning a special occasion. Travellers searching for luxury hotels near Guduvanchery, Chennai can compare available facilities, room rates, and guest policies through official hotel websites.",
      "When planning a stay, confirm reservation details and visitor requirements directly with the property. Hotel bookings are separate from any companionship listing, and all guests must follow the property's rules.",
      "For those researching premium accommodation near GST Road, convenient location, verified booking channels, and transparent policies are useful factors to consider.",
    ],
    areasTitle: "Nearby Locations for Dining and Comfortable Stays",
    areas: [
      {
        name: "Vandalur",
        description:
          "Restaurants and hotel dining near Arignar Anna Zoological Park and GST Road — useful for visitors combining sightseeing with a meal or overnight stay.",
      },
      {
        name: "Maraimalai Nagar and Potheri",
        description:
          "Local eateries, cafés, and hotels serving the surrounding residential and business areas along the southern suburban corridor.",
      },
      {
        name: "Sriperumbudur",
        description:
          "Business hotels and dining options around the SIPCOT and Chennai–Bengaluru Highway corridor, including landmarks such as the Rajiv Gandhi Memorial.",
      },
      {
        name: "Chengalpattu",
        description:
          "A wider selection of town-centre restaurants, shops, and accommodation farther south along the GST Road corridor.",
      },
    ],
    featuredTitle: "Hotels to Research Along the GST Road Corridor",
    featuredHotels: [
      {
        name: "Fortune Select Grand Parkway, Chennai",
        tagline: "Oragadam · GST corridor",
        categoryBadge: "BUSINESS · PREMIUM",
        rating: 4.5,
        amenityPills: ["Dining", "Pool", "Parking"],
        image: hotelH1,
        description:
          "A full-service option in the Oragadam–GST Road belt worth comparing for business stays and weekend visits south of central Chennai.",
        address: "Grand Southern Trunk Road, Oragadam, Chennai",
      },
      {
        name: "Lemon Tree Hotel, Chennai Shimona",
        tagline: "Southern corridor stay",
        categoryBadge: "MIDSCALE · COMFORT",
        rating: 4.3,
        amenityPills: ["Restaurant", "Wi‑Fi", "Gym"],
        image: hotelH2,
        description:
          "A practical hotel choice for travellers using the southern suburban rail and road links near Guduvanchery and Kattankulathur.",
        address: "Shimona, Chennai",
      },
      {
        name: "Ibis Chennai Sipcot Hotel",
        tagline: "Sriperumbudur · SIPCOT",
        categoryBadge: "BUSINESS · VALUE",
        rating: 4.4,
        amenityPills: ["Dining", "Meeting rooms", "Parking"],
        image: hotelH3,
        description:
          "Useful for visitors working or staying around Sriperumbudur and the industrial corridor west of Guduvanchery.",
        address: "SIPCOT Industrial Park, Sriperumbudur, Chennai",
      },
      {
        name: "Holiday Inn Chennai OMR IT Expressway",
        tagline: "OMR · expressway access",
        categoryBadge: "INTERNATIONAL · CHAIN",
        rating: 4.5,
        amenityPills: ["Pool", "Dining", "City access"],
        image: hotelH4,
        description:
          "An option to compare when you need expressway connectivity between southern suburbs and Chennai's IT corridors.",
        address: "Old Mahabalipuram Road, Chennai",
      },
    ],
    extraBlock: {
      title: "Dining and Comfortable Stays Near Guduvanchery",
      paragraphs: [
        "Staying near GST Road can make it easier to reach restaurants, cafés, and local attractions across the southern Chennai suburbs. Compare each property's location against your plans before you book.",
        "Confirm visitor policies, check-in requirements, and current rates directly with the hotel. Do not assume that a companionship arrangement affects hotel rules or guest registration requirements.",
      ],
    },
  },
  sightseeing: {
    title: "Nearby Locations to Explore Around Guduvanchery",
    intro:
      "Guduvanchery is connected to several towns and suburbs across the Chennai region, making it a useful starting point for exploring nearby destinations. Visitors can discover local dining spots, shopping areas, cultural attractions, and comfortable places to stay while exploring the surrounding areas.",
    placesTitle: "Nearby Areas Around Guduvanchery",
    placesLayout: "showcase",
    image: GUDUVANCHERY_PAGE_IMAGES.sections[3]?.src,
    places: [
      {
        name: "Urapakkam",
        tagline: "GST Road · neighbour",
        image: GUDUVANCHERY_PAGE_IMAGES.sections[0]?.src,
        description:
          "A nearby residential locality with access to the GST Road corridor and local transport links. Visitors can explore everyday shopping, cafés, and dining options — a practical neighbouring area when comparing Russian escort listings near Guduvanchery.",
      },
      {
        name: "Vandalur",
        tagline: "Zoo · GST corridor",
        image: GUDUVANCHERY_PAGE_IMAGES.sections[1]?.src,
        description:
          "Known for Arignar Anna Zoological Park and its position along GST Road. Useful for sightseeing, casual restaurants, and transport connections across southern Chennai suburbs.",
      },
      {
        name: "Potheri and Kattankulathur",
        tagline: "Rail · university belt",
        image: GUDUVANCHERY_PAGE_IMAGES.sections[2]?.src,
        description:
          "Located along the southern suburban rail and road corridor, with student-focused cafés, eateries, and accommodation nearby — relevant for visitors exploring companionship options around Guduvanchery and Kattankulathur.",
      },
      {
        name: "Maraimalai Nagar",
        tagline: "Industrial · GST Road",
        image: GUDUVANCHERY_PAGE_IMAGES.sections[3]?.src,
        description:
          "A growing suburban and industrial area along GST Road with local restaurants, shopping facilities, and hotels serving business and leisure travellers.",
      },
      {
        name: "Sriperumbudur",
        tagline: "Highway · SIPCOT",
        image: hotelH3,
        description:
          "A well-known town west of Guduvanchery on the Chennai–Bengaluru Highway. Explore local landmarks including the Rajiv Gandhi Memorial, plus hotels and dining around the industrial corridor.",
      },
      {
        name: "Chengalpattu",
        tagline: "South GST · town centre",
        image: hotelH4,
        description:
          "Additional shopping, dining, transport, and accommodation choices farther south along GST Road — a wider regional option for visitors travelling beyond Guduvanchery.",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "Where can I explore Russian escorts in Guduvanchery?",
        answer:
          "You can browse relevant profiles on Foreign Escort and review the available information. Confirm availability directly before making plans.",
      },
      {
        question: "Are Russian companion profiles available in Guduvanchery, Chennai?",
        answer:
          "Availability may change. Check current listings to see which profiles serve Guduvanchery and nearby areas.",
      },
      {
        question: "Can I arrange romantic companionship in Guduvanchery?",
        answer:
          "Adults can discuss mutually agreed plans for dining, conversation, or social outings. All arrangements should respect personal boundaries and consent.",
      },
      {
        question: "Are luxury hotels available near Guduvanchery?",
        answer:
          "The wider GST Road corridor offers accommodation options across different price ranges. Check official websites for rates, amenities, and guest policies.",
      },
      {
        question: "How do I choose a Russian escort profile in Chennai?",
        answer:
          "Review the profile description, verify contact information where possible, confirm availability, and discuss expectations clearly. Avoid suspicious payment requests.",
      },
      {
        question: "Are there romantic restaurants near Guduvanchery?",
        answer:
          "You can explore restaurants and cafés in Guduvanchery and surrounding neighbourhoods. Check current opening hours before visiting.",
      },
      {
        question: "What should I confirm before meeting a companion?",
        answer:
          "Discuss the time, location, agreed costs, and expectations beforehand. Choose a safe setting and ensure that all arrangements are voluntary.",
      },
      {
        question: "Does Foreign Escort guarantee profile availability?",
        answer:
          "No. Listings and availability can change, so confirm the current details directly with the provider.",
      },
    ],
  },
};
