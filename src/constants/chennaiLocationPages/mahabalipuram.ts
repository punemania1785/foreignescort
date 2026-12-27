import type { ChennaiLocationPageContent } from "./types";
import { MAHABALIPURAM_PAGE_IMAGES } from "@/constants/profileImages";
import type { RichTextPart } from "@/lib/richText";
import { buildSeoRichParagraphs, getChennaiSeoHighlightConfig } from "@/lib/keywordHighlight";
import hotelH1 from "@/assets/hotels/h1.jpg";
import hotelH2 from "@/assets/hotels/h2.jpg";
import hotelH3 from "@/assets/hotels/h3.jpg";
import hotelH4 from "@/assets/hotels/h4.jpg";
import hotelH5 from "@/assets/hotels/h5.jpg";

const SLUG = "mahabalipuram-russian-escorts";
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

function mahabSection(
  index: number,
  title: string,
  body: string,
  options?: {
    linkForeignEscortHome?: boolean;
    foreignEscortParagraphIndex?: number;
    samePageLink?: { phrase: string; paragraphIndex: number };
  },
) {
  const images = MAHABALIPURAM_PAGE_IMAGES.sections;
  const image = images[index % images.length]?.src ?? MAHABALIPURAM_PAGE_IMAGES.hero.src;
  const paragraphs = body.split(/\n\n+/).filter(Boolean);
  let bodyParagraphsRich = buildSeoRichParagraphs(paragraphs, SEO_CONFIG, SLUG, { samePageParagraphIndex: -1 });
  if (options?.samePageLink) {
    const { phrase, paragraphIndex } = options.samePageLink;
    const href = `/${SLUG.replace(/^\/+/, "")}`;
    if (bodyParagraphsRich[paragraphIndex]) {
      bodyParagraphsRich[paragraphIndex] = bodyParagraphsRich[paragraphIndex].map((part) =>
        part.text.toLowerCase() === phrase.toLowerCase() ? { ...part, href } : part,
      );
    }
  }
  if (options?.linkForeignEscortHome) {
    const feIndex = options.foreignEscortParagraphIndex ?? 0;
    if (bodyParagraphsRich[feIndex]) {
      bodyParagraphsRich[feIndex] = linkPhraseInParagraph(bodyParagraphsRich[feIndex], "Foreign Escort", "/");
    }
  }
  return {
    title,
    body,
    image,
    bodyParagraphsRich,
  };
}

export const MAHABALIPURAM_CHENNAI_PAGE: ChennaiLocationPageContent = {
  slug: "mahabalipuram-russian-escorts",
  name: "Mahabalipuram",
  shortName: "Mahabalipuram",
  areaType: "Shore Temple · Mamallapuram coast · ECR getaways",
  heroImage: MAHABALIPURAM_PAGE_IMAGES.hero.src,
  heroTitle: "Russian Escorts in Mahabalipuram",
  heroParagraphs: [
    "Mahabalipuram, also known as Mamallapuram, is a beautiful coastal destination near Chennai, celebrated for its historic monuments, scenic beaches, and relaxing atmosphere. Adults exploring Russian escorts in Mahabalipuram may be interested in discovering companionship listings for social occasions, conversations, and planned outings.",
    "Online directories such as Foreign Escort offer a starting point for exploring available profiles. Review the information carefully, check availability, and communicate expectations before arranging a meeting.",
  ],
  seoKeywordHighlights: true,
  skipHeroInternalLinks: true,
  skipIntroBand: true,
  sections: [
    mahabSection(
      0,
      "Romantic Companionship by the Beautiful Coast",
      "Mahabalipuram's coastal scenery provides a lovely backdrop for a relaxed evening. From enjoying ocean views to sharing dinner at a seaside restaurant, the area offers opportunities for adults who appreciate romance and engaging conversation.\n\nThose searching for romantic companionship in Mahabalipuram can consider planning a thoughtful outing that suits everyone's preferences. Mutual interest, clear communication, and respect for personal boundaries are essential to an enjoyable experience.",
    ),
    mahabSection(
      1,
      "Sensual Evenings and Memorable Experiences",
      "A special evening often comes down to atmosphere, chemistry, and meaningful conversation. Gentle sea breezes, elegant dining, and the calming sound of the waves can create a romantic setting for adults seeking a memorable social experience.\n\nPeople searching for sensual companionship near Chennai should communicate their expectations clearly and ensure every interaction is consensual. Respect, comfort, and personal choice should always come first.",
    ),
    mahabSection(
      2,
      "Explore Russian Companion Profiles in Mahabalipuram",
      "Finding a suitable profile begins with understanding your preferences. Adults exploring Russian escorts in Mahabalipuram can browse Russian companion profiles in Mahabalipuram, review available descriptions, check contact information, and confirm arrangements directly.\n\nIf you are comparing Russian escorts near Chennai, consider location, availability, communication, and the details agreed upon beforehand. Be cautious of unverified listings or requests for unusual advance payments.",
      {
        samePageLink: { phrase: "Russian escorts near Chennai", paragraphIndex: 1 },
      },
    ),
    mahabSection(
      3,
      "Romantic Dates and Intimate Conversations",
      "Romance does not always require elaborate plans. A quiet dinner, a coastal walk in a permitted public area, or an engaging conversation over coffee can provide a pleasant way to spend time together.\n\nFor adults exploring romantic escort experiences in Mahabalipuram, discussing the venue, schedule, expectations, and costs in advance can help avoid misunderstandings and make the outing more comfortable.",
    ),
    mahabSection(
      4,
      "Luxury Beach Resorts and Hotels in Mahabalipuram",
      "Mahabalipuram features a range of hotels and resorts, including properties with coastal views, restaurants, and leisure facilities. Travellers searching for luxury hotels in Mahabalipuram can compare amenities, rates, and availability through official booking channels.\n\nAlways check guest registration requirements and visitor policies before making arrangements. Hotel reservations are separate from any companionship listing, and all guests must follow the property's rules.",
    ),
    mahabSection(
      5,
      "Elegant Dining and Coastal Evening Experiences",
      "The coastal dining scene is one of Mahabalipuram's attractions. Visitors can explore seafood restaurants, cafés, and hotel dining venues for a casual meal or a more sophisticated evening.\n\nPeople searching for dinner companionship in Mahabalipuram can plan a meeting at a suitable public venue and confirm details in advance. Courtesy, honest communication, and mutual agreement help create a positive experience.",
    ),
    mahabSection(
      6,
      "Privacy, Comfort, and Mutual Respect",
      "Before contacting any listing, check the available details and communicate clearly about expectations. Protect your personal information, verify contact details where possible, and avoid profiles that make unrealistic promises.\n\nAnyone exploring premium companionship in Mahabalipuram should prioritise consent, personal safety, and transparent arrangements. Both adults should feel free to set boundaries or decline a proposed meeting.",
    ),
    mahabSection(
      7,
      "Explore Romantic Attractions Around Mahabalipuram",
      "Mahabalipuram is known for attractions such as Shore Temple, the Group of Monuments, and its coastal scenery. Visitors can plan sightseeing, enjoy local dining, and explore the town's cultural heritage.\n\nFor people searching for romantic places in Mahabalipuram, these attractions offer ideas for a relaxed outing. Check local access rules, weather conditions, and opening hours before visiting.",
    ),
    mahabSection(
      8,
      "Find Your Preferred Companion in Mahabalipuram",
      "Choosing a suitable listing means considering more than location alone. Review the profile, communicate respectfully, confirm availability, and agree on the details before meeting.\n\nForeign Escort can serve as a starting point for exploring Russian escort listings in Mahabalipuram and related companionship options near Chennai. Make informed decisions and prioritise transparency, consent, and mutual respect.",
      { linkForeignEscortHome: true, foreignEscortParagraphIndex: 1 },
    ),
  ],
  hotels: {
    layout: "showcaseOnMd",
    introEyebrow: "Where to stay",
    title: "Luxury Hotels and Exclusive Beach Resorts in Mahabalipuram",
    image: hotelH5,
    paragraphs: [
      "Mahabalipuram is known for its coastline, heritage sites, and resort-style stays along East Coast Road. Whether you are planning a weekend escape or a special evening by the sea, comparing luxury hotels in Mahabalipuram can help you choose a setting that suits your plans.",
      "The area offers beachfront resorts, palace-inspired properties, and modern hotels near Mamallapuram's monuments. Before booking, check room categories, dining options, and guest policies directly with each property.",
      "If another adult will visit your room, confirm visitor registration rules in advance. Hotel bookings are separate from any companionship listing, and all guests must follow the property's terms.",
    ],
    areasTitle: "Popular areas for coastal stays near Mahabalipuram",
    areas: [
      {
        name: "Shore Temple & town centre",
        description: "Heritage landmarks, local restaurants, and stays within easy reach of Mamallapuram's main sights.",
      },
      {
        name: "East Coast Road corridor",
        description: "Resort properties and scenic drives connecting Mahabalipuram with wider Chennai coastal destinations.",
      },
      {
        name: "Temple Bay & beachfront",
        description: "Large resort grounds, pool facilities, and dining near the bay and coastal viewpoints.",
      },
      {
        name: "Fisherman's Cove approach",
        description: "Upscale coastal options toward the northern ECR stretch for longer leisure stays.",
      },
    ],
    featuredTitle: "Premium Coastal Resorts",
    featuredHotels: [
      {
        name: "Kaldan Samudhra Palace",
        tagline: "Palace-inspired · ECR coast",
        categoryBadge: "LUXURY · RESORT",
        rating: 4.7,
        amenityPills: ["Pool", "Dining", "Grounds"],
        image: hotelH1,
        description:
          "Palace-inspired architecture on East Coast Road with suites, landscaped grounds, and dining—worth comparing for an indulgent coastal getaway near Mahabalipuram.",
        address: "East Coast Road, Mahabalipuram area",
      },
      {
        name: "Radisson Blu Resort Temple Bay Mamallapuram",
        tagline: "Beachfront · expansive grounds",
        categoryBadge: "5 STAR · BEACH RESORT",
        rating: 4.8,
        amenityPills: ["Pools", "Dining", "Events"],
        image: hotelH2,
        description:
          "Expansive resort grounds and coastal facilities near Mamallapuram's heritage sites—suited to travellers combining sightseeing with a relaxed seaside stay.",
        address: "Mamallapuram, Chennai coast",
      },
      {
        name: "InterContinental Chennai Mahabalipuram Resort",
        tagline: "Beachfront luxury · ECR",
        categoryBadge: "LUXURY · BEACH",
        rating: 4.7,
        amenityPills: ["Beach", "Wellness", "Dining"],
        image: hotelH3,
        description:
          "Contemporary luxury on East Coast Road with beachfront surroundings—compare suites and guest policies before booking an upscale stay near Mahabalipuram.",
        address: "East Coast Road, near Mahabalipuram",
      },
      {
        name: "Welcomhotel by ITC Hotels, Kences Palm Beach",
        tagline: "Resort-style · coastal calm",
        categoryBadge: "RESORT · LEISURE",
        rating: 4.5,
        amenityPills: ["Coastal views", "Dining", "Pool"],
        image: hotelH4,
        description:
          "Resort-style coastal calm within reach of Mahabalipuram's monuments—an option for premium beach resorts in Mahabalipuram research.",
        address: "Mahabalipuram coast",
      },
      {
        name: "Four Points by Sheraton Mahabalipuram Resort & Convention Center",
        tagline: "Modern stay · near heritage sites",
        categoryBadge: "BUSINESS · RESORT",
        rating: 4.4,
        amenityPills: ["Meetings", "Dining", "ECR access"],
        image: hotelH5,
        description:
          "Modern rooms and leisure amenities along East Coast Road, convenient for visitors exploring Shore Temple and nearby heritage attractions.",
        address: "East Coast Road, Kanchipuram district",
      },
    ],
    closingNote:
      "These are accommodation options to research, not endorsements of any particular guest arrangement. Confirm reservations, guest registration requirements, and visitor policies directly with each property.",
    extraBlock: {
      title: "Plan an Elegant Coastal Experience",
      paragraphs: [
        "Whether you are exploring Russian companion profiles in Mahabalipuram, planning a romantic dinner, or arranging a relaxing weekend, the town's luxury hotels and beachfront resorts provide several accommodation choices.",
        "Confirm reservations, guest registration requirements, and visitor policies directly with each property before you travel.",
      ],
    },
    hotelFaq: {
      title: "FAQs About Hotels in Mahabalipuram",
      items: [
        {
          question: "Which luxury hotels can I compare in Mahabalipuram?",
          answer:
            "Options include Kaldan Samudhra Palace, Radisson Blu Temple Bay, InterContinental Chennai Mahabalipuram Resort, Kences Palm Beach, and Four Points by Sheraton. Compare locations, amenities, and current rates on official sites.",
        },
        {
          question: "How do I check visitor policies at beach resorts?",
          answer:
            "Contact the property before booking and ask about guest registration, identification requirements, and visitor access. Policies differ between resorts.",
        },
        {
          question: "Are coastal resorts suitable for weekend stays?",
          answer:
            "Many visitors use Mahabalipuram for short coastal breaks. Check travel time from Chennai, room availability, and monument opening hours when planning.",
        },
      ],
    },
  },
  sightseeing: {
    title: "Explore Nearby Sightseeing in Mahabalipuram – A Local Guide",
    intro:
      "Mahabalipuram, also known as Mamallapuram, is a captivating coastal destination where ancient heritage meets scenic beaches and relaxed seaside charm. For visitors exploring Russian escorts in Mahabalipuram, the town also offers opportunities to enjoy cultural landmarks, ocean views, local cafés, and memorable sightseeing experiences. Whether you're planning a leisurely day out, a romantic coastal evening, or a weekend escape, these nearby attractions add a touch of culture and elegance to your visit.",
    placesLayout: "list",
    placesTitle: "Heritage landmarks & coastal stops",
    image: MAHABALIPURAM_PAGE_IMAGES.sections[3]?.src,
    places: [
      {
        name: "Shore Temple",
        tagline: "Historic · Bay of Bengal views",
        image: MAHABALIPURAM_PAGE_IMAGES.sections[3]?.src,
        websiteUrl: "https://en.wikipedia.org/wiki/Shore_Temple",
        websiteLinkLabel: "Shore Temple overview",
        description:
          "A signature landmark overlooking the Bay of Bengal, the Shore Temple is ideal for travellers interested in historic architecture and coastal photography. It adds a cultural highlight to any Mahabalipuram sightseeing itinerary.",
      },
      {
        name: "Pancha Rathas",
        tagline: "UNESCO heritage · monolithic monuments",
        image: MAHABALIPURAM_PAGE_IMAGES.sections[0]?.src,
        websiteUrl: "https://whc.unesco.org/en/list/249",
        websiteLinkLabel: "UNESCO World Heritage",
        description:
          "Discover five remarkable monolithic monuments showcasing the artistic skill of the Pallava period. This UNESCO-listed heritage complex is a wonderful stop for architecture enthusiasts and anyone exploring the town's ancient history.",
      },
      {
        name: "Arjuna's Penance",
        tagline: "Rock relief · sculpture",
        image: MAHABALIPURAM_PAGE_IMAGES.sections[1]?.src,
        websiteUrl: "https://en.wikipedia.org/wiki/Arjuna%27s_Penance",
        websiteLinkLabel: "Arjuna's Penance overview",
        description:
          "Admire the impressive open-air rock relief featuring detailed figures, animals, and mythological scenes. It is one of the area's most distinctive cultural attractions and a rewarding stop for visitors interested in sculpture and history.",
      },
      {
        name: "Krishna's Butter Ball",
        tagline: "Natural curiosity · photo stop",
        image: MAHABALIPURAM_PAGE_IMAGES.sections[2]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=Krishna%27s+Butter+Ball+Mahabalipuram",
        websiteLinkLabel: "Krishna's Butter Ball",
        description:
          "This enormous balancing boulder is one of Mahabalipuram's best-known natural curiosities. Its unusual position makes it a popular stop for sightseeing and memorable holiday photographs.",
      },
      {
        name: "Mahabalipuram Beach",
        tagline: "Coastal atmosphere · sea views",
        image: MAHABALIPURAM_PAGE_IMAGES.hero.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=Mahabalipuram+Beach",
        websiteLinkLabel: "Mahabalipuram Beach",
        description:
          "Enjoy the coastal atmosphere, sea views, and the sound of the waves at Mahabalipuram Beach. It can be a relaxing addition to a sightseeing day, although visitors should follow local safety advice and posted beach restrictions.",
      },
    ],
  },
  dining: {
    title: "Fine Dining and Romantic Restaurants in Mahabalipuram",
    intro:
      "Mahabalipuram offers a delightful mix of coastal dining, fresh seafood, elegant resort restaurants, and relaxed cafés. For visitors exploring Russian escorts in Mahabalipuram, the local dining scene can complement a sightseeing itinerary or provide inspiration for a memorable evening by the sea. From sophisticated hotel dining to casual beachfront meals, choosing a welcoming restaurant is a lovely way to experience the town's coastal atmosphere.",
    placesLayout: "list",
    placesTitle: "Coastal restaurants & resort dining",
    image: MAHABALIPURAM_PAGE_IMAGES.sections[0]?.src,
    places: [
      {
        name: "The Wharf Restaurant",
        tagline: "Radisson Blu Temple Bay",
        image: hotelH2,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=The+Wharf+Restaurant+Radisson+Blu+Temple+Bay+Mahabalipuram",
        websiteLinkLabel: "The Wharf on Google Maps",
        description:
          "Set within Radisson Blu Resort Temple Bay, The Wharf is an upscale dining option for visitors who appreciate a polished atmosphere and coastal views. Consider it for a leisurely dinner or a special occasion.",
      },
      {
        name: "L'attitude 49",
        tagline: "Grande Bay Resort",
        image: hotelH3,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=L%27attitude+49+Grande+Bay+Mahabalipuram",
        websiteLinkLabel: "L'attitude 49 on Google Maps",
        description:
          "Located at Grande Bay Resort, L'attitude 49 offers Indian coastal dishes, seafood, Asian-inspired flavours, and international favourites in a contemporary resort setting.",
      },
      {
        name: "KoKoMMo Tiki Shack",
        tagline: "InterContinental Mahabalipuram",
        image: hotelH4,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=KoKoMMo+Tiki+Shack+InterContinental+Mahabalipuram",
        websiteLinkLabel: "KoKoMMo on Google Maps",
        description:
          "For a relaxed tropical atmosphere, KoKoMMo Tiki Shack at InterContinental Chennai Mahabalipuram Resort offers a beachfront setting that works well for sunset dining and an unhurried evening.",
      },
      {
        name: "Marmoris Beach Lounge",
        tagline: "Sea Breeze Beach Resort",
        image: hotelH5,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=Marmoris+Beach+Lounge+Mahabalipuram",
        websiteLinkLabel: "Marmoris Beach Lounge",
        description:
          "Located within Sea Breeze Beach Resort, Marmoris offers beachside dining close to the shoreline. Its coastal ambience makes it an option for visitors seeking a relaxed lunch or sunset meal.",
      },
      {
        name: "Searock Restaurant",
        tagline: "Fisherman Colony · seafood",
        image: MAHABALIPURAM_PAGE_IMAGES.sections[1]?.src,
        websiteUrl: "https://www.google.com/maps/search/?api=1&query=Searock+Restaurant+Mahabalipuram",
        websiteLinkLabel: "Searock Restaurant",
        description:
          "Searock is a more casual coastal choice in Fisherman Colony, known for seafood and views towards the Bay of Bengal. It is suitable for visitors who want to enjoy local flavours near the beach.",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "Where can I explore Russian escorts in Mahabalipuram?",
        answer:
          "You can browse relevant listings on Foreign Escort and review the available profile details. Confirm availability and arrangements directly before making plans.",
      },
      {
        question: "Are Russian companion listings available in Mahabalipuram?",
        answer:
          "Listings and availability can change. Check current profiles to see whether providers serve Mahabalipuram or nearby areas.",
      },
      {
        question: "Can I plan a romantic evening in Mahabalipuram?",
        answer:
          "Yes. The town offers coastal restaurants, cafés, and sightseeing opportunities. Any companionship arrangements should be discussed and agreed upon by the adults involved.",
      },
      {
        question: "Are there luxury hotels in Mahabalipuram?",
        answer:
          "Yes. The area has hotels and beach resorts at different price points. Check official websites for current rates, room availability, and guest policies.",
      },
      {
        question: "How can I choose a suitable companion profile?",
        answer:
          "Read the description, verify contact information where possible, confirm availability, and discuss expectations clearly. Be cautious of suspicious payment requests.",
      },
      {
        question: "Is Mahabalipuram suitable for a coastal date?",
        answer:
          "Mahabalipuram offers seaside scenery, restaurants, and historic attractions that can suit a relaxed outing. Check local conditions and venue access before travelling.",
      },
      {
        question: "What should I confirm before meeting?",
        answer:
          "Discuss the meeting location, timing, costs, expectations, and boundaries. Choose a safe setting and ensure all arrangements are voluntary and consensual.",
      },
      {
        question: "Does Foreign Escort guarantee profile availability?",
        answer:
          "No. Availability and listing accuracy may vary. Contact the listed provider to confirm current information before making arrangements.",
      },
    ],
  },
};
