import type { ChennaiLocationPageContent, ChennaiLocationSection } from "./types";
import type { CityAreaImage } from "@/constants/cityAreaPages/types";
import hotelH5 from "@/assets/hotels/h5.jpg";
import { buildSeoRichParagraphs, getChennaiSeoHighlightConfig } from "@/lib/keywordHighlight";
import { getPageSeoKeyword } from "@/constants/seoKeywordPlacement";
import { partsWithEmphasisKeyword } from "@/lib/seoKeywordEmphasis";
import type { RichTextPart } from "@/lib/richText";

export type ChennaiAreaPageImages = {
  hero: CityAreaImage;
  sections: CityAreaImage[];
};

export type BuildChennaiAreaPageInput = {
  slug: string;
  name: string;
  shortName: string;
  areaType: string;
  images: ChennaiAreaPageImages;
  localityHint: string;
  nearbyCompare?: string;
  hotelNames: string[];
  hotelAreaLabels?: string[];
};

function sectionForArea(
  slug: string,
  images: ChennaiAreaPageImages,
  index: number,
  title: string,
  body: string,
): ChennaiLocationSection {
  const image = images.sections[index % images.sections.length]?.src ?? images.hero.src;
  const config = getChennaiSeoHighlightConfig(slug);
  const paragraphs = body.split(/\n\n+/).filter(Boolean);
  return {
    title,
    body,
    image,
    bodyParagraphsRich: config
      ? buildSeoRichParagraphs(paragraphs, config, slug, { samePageParagraphIndex: -1 })
      : undefined,
  };
}

export function buildChennaiAreaPage(input: BuildChennaiAreaPageInput): ChennaiLocationPageContent {
  const { slug, name, shortName, areaType, images, localityHint, nearbyCompare, hotelNames } = input;
  const compareLine = nearbyCompare ?? "other Chennai neighbourhoods";

  const sections: ChennaiLocationSection[] = [
    sectionForArea(
      slug,
      images,
      0,
      `${shortName}: ${areaType}`,
      `${name} is ${localityHint} Clients booking Russian escorts in ${shortName} usually want a companion who can arrive at a nearby hotel or residence without a long cross-city delay.\n\nThe desk confirms who is actually available for ${shortName}, shares current photographs, and agrees the rate before anyone travels.`,
    ),
    sectionForArea(
      slug,
      images,
      1,
      `How bookings work in ${shortName}`,
      `Start with a WhatsApp message that includes ${shortName}, the preferred time and the duration. The desk replies with companions who can attend that neighbourhood, not a gallery copied from ${compareLine}.\n\nIf a profile is not in town, we say so. That keeps ${shortName} bookings honest and avoids a last-minute substitute.`,
    ),
    sectionForArea(
      slug,
      images,
      2,
      `Evenings planned around ${shortName}`,
      `${shortName} suits different plans: a dinner nearby, a hotel visit, or a quieter residence booking. Travel time from other parts of Chennai can change with traffic, so share the exact address only when you are ready.\n\nA clear brief helps the companion arrive on time and professionally presented.`,
    ),
    sectionForArea(
      slug,
      images,
      3,
      `Social occasions in ${shortName}`,
      `Business dinners, celebrations and weekend plans in ${shortName} often need a companion who can hold conversation and dress for the room. Tell the desk the occasion and we will suggest suitable profiles.\n\nAvailability changes, so advance notice helps if you want a specific companion.`,
    ),
    sectionForArea(
      slug,
      images,
      4,
      `Hotels commonly used near ${shortName}`,
      `Guests researching ${shortName} often compare ${hotelNames.slice(0, 3).join(", ")}. These are nearby stay options, not partner hotels.\n\nConfirm visitor rules directly with the property. Hotel bookings are separate from companionship arrangements.`,
    ),
    sectionForArea(
      slug,
      images,
      5,
      `Dining near ${shortName}`,
      `${shortName} and the surrounding streets have restaurants and cafés that work for a first meeting or a longer dinner. Choose a venue that matches the evening, then decide whether the rest of the booking stays private.\n\nThe desk can coordinate timing around a reservation if you share it in advance.`,
    ),
    sectionForArea(
      slug,
      images,
      6,
      `Privacy for ${shortName} bookings`,
      `Enquiries for ${shortName} stay with the booking desk. We do not store client files, share personal details, or follow up uninvited.\n\nShare only what is needed to confirm the meeting. Companions arrive and leave discreetly.`,
    ),
    sectionForArea(
      slug,
      images,
      7,
      `${shortName} and nearby Chennai areas`,
      `${name} is ${localityHint} Visitors also compare ${compareLine} depending on hotel location and traffic.\n\nIf your stay is closer to another neighbourhood, tell the desk. Coverage is coordinated from the same Chennai team.`,
    ),
  ];

  const hotelAreas =
    input.hotelAreaLabels?.map((label) => ({
      name: label,
      description: `Hotels, dining, and practical stays convenient to ${label} when planning visits around ${shortName}.`,
    })) ??
    hotelNames.map((hotel) => ({
      name: hotel,
      description: `Researched option for visitors comparing stays and outcall logistics near ${shortName}, Chennai.`,
    }));

  const pageKeyword = getPageSeoKeyword(slug);
  const heroParagraphs = [
    `${name} is ${localityHint} Russian escorts in ${shortName} are coordinated by the Chennai desk for hotel outcall, dinner dates and private residences in this neighbourhood.`,
    `Share the time, duration and preferred style of evening. The desk confirms current availability for ${shortName} and keeps the booking discreet.`,
  ];
  const heroParagraphsRich: RichTextPart[][] | undefined = pageKeyword
  ? heroParagraphs.map((paragraph, index) =>
      index === 1 ? partsWithEmphasisKeyword(paragraph, pageKeyword) : [{ text: paragraph }],
    )
    : undefined;

  return {
    slug,
    name,
    shortName,
    areaType,
    heroImage: images.hero.src,
    heroTitle: `Russian Escorts in ${shortName}, Chennai`,
    seoKeywordHighlights: true,
    skipIntroBand: true,
    skipHeroInternalLinks: true,
    heroParagraphs,
    heroParagraphsRich,
    sections,
    hotels: {
      layout: "showcaseOnMd",
      introEyebrow: "Where to stay",
      title: `Hotels and Luxury Stays Near ${shortName}, Chennai`,
      image: hotelH5,
      paragraphs: [
        `${shortName} offers convenient access to hotels, restaurants, and transport links across Chennai. Whether you are planning a short visit or a relaxed evening, choosing accommodation in a convenient location can make your plans easier.`,
        `When comparing hotels, consider room comfort, amenities, transport connections, and proximity to your preferred destinations. Check current rates and availability directly with the property, and review guest policies before booking.`,
        `If another adult will visit your room, confirm visitor registration rules in advance. Hotel bookings are separate from any companionship listing, and all guests must follow the property's terms.`,
      ],
      areasTitle: `Popular areas for hotels near ${shortName}`,
      areas: hotelAreas,
      featuredTitle: `Recommended hotels near ${shortName}`,
      featuredHotels: hotelNames.slice(0, 4).map((hotel, index) => ({
        name: hotel,
        tagline: index === 0 ? "Frequently searched stay" : "Compare on official site",
        categoryBadge: index === 0 ? "LUXURY" : "HOTEL",
        amenityPills: ["Dining", "City access", "Concierge"],
        image: images.sections[index % images.sections.length]?.src ?? images.hero.src,
        description: `${hotel} is often researched by visitors planning evenings around ${shortName}. Confirm rates, availability, and visitor policies on the hotel's official channels.`,
        address: `${shortName}, Chennai`,
      })),
      closingNote:
        "Confirm room rates, availability, visitor policies, and booking requirements directly with each hotel. These properties are options to research, not endorsements of any particular guest arrangement.",
    },
    faq: {
      title: `Frequently Asked Questions About Russian Escorts in ${shortName}`,
      items: [
        {
          question: `Where can I find Russian escorts in ${shortName}?`,
          answer:
            "You can explore location-based profiles on Foreign Escort and review the available profile information. Confirm the accuracy of details before making arrangements.",
        },
        {
          question: `What makes ${shortName} a convenient location in Chennai?`,
          answer: `${localityHint} Check current traffic and hotel policies when planning your visit.`,
        },
        {
          question: `Are there hotels and restaurants near ${shortName}?`,
          answer:
            "Yes, the area has a variety of dining and accommodation options. Check current availability, location, amenities, and visitor policies directly with the relevant business.",
        },
        {
          question: "How can I choose a suitable escort profile?",
          answer:
            "Read the profile carefully, verify the information where possible, and communicate clearly about expectations. Be cautious about misleading claims or unusual payment requests.",
        },
        {
          question: "How can I ensure privacy and respect personal boundaries?",
          answer:
            "Share only necessary information, communicate respectfully, and obtain clear consent. Respect any person's decision to decline or change their mind.",
        },
        {
          question: "How can I confirm availability and service details?",
          answer:
            "Use the stated contact details and confirm the relevant details before travelling or making commitments.",
        },
      ],
    },
  };
}