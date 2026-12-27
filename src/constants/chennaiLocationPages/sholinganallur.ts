import type { RichTextPart } from "@/lib/richText";
import type { ChennaiLocationPageContent } from "./types";
import { SHOLINGANALLUR_PAGE_IMAGES } from "@/constants/profileImages";
import { applySamePageLinkInParagraph, buildSeoRichParagraphs, getChennaiSeoHighlightConfig } from "@/lib/keywordHighlight";
import hotelH1 from "@/assets/hotels/h1.jpg";
import hotelH2 from "@/assets/hotels/h2.jpg";
import hotelH3 from "@/assets/hotels/h3.jpg";
import hotelH4 from "@/assets/hotels/h4.jpg";
import hotelH5 from "@/assets/hotels/h5.jpg";

const SLUG = "sholinganallur-russian-escorts";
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

function sholingSection(
  index: number,
  title: string,
  body: string,
  options?: {
    linkForeignEscortHome?: boolean;
    foreignEscortParagraphIndex?: number;
    samePageLink?: { phrase: string; paragraphIndex: number };
  },
) {
  const images = SHOLINGANALLUR_PAGE_IMAGES.sections;
  const image = images[index % images.length]?.src ?? SHOLINGANALLUR_PAGE_IMAGES.hero.src;
  const paragraphs = body.split(/\n\n+/).filter(Boolean);
  let bodyParagraphsRich = buildSeoRichParagraphs(paragraphs, SEO_CONFIG, SLUG, { samePageParagraphIndex: -1 });
  if (options?.samePageLink) {
    const { phrase, paragraphIndex } = options.samePageLink;
    if (bodyParagraphsRich[paragraphIndex]) {
      bodyParagraphsRich[paragraphIndex] = applySamePageLinkInParagraph(
        bodyParagraphsRich[paragraphIndex],
        phrase,
        SLUG,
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

export const SHOLINGANALLUR_CHENNAI_PAGE: ChennaiLocationPageContent = {
  slug: SLUG,
  name: "Sholinganallur",
  shortName: "Sholinganallur",
  areaType: "OMR IT corridor · Old Mahabalipuram Road · South Chennai",
  heroImage: SHOLINGANALLUR_PAGE_IMAGES.hero.src,
  heroTitle: "Discover Russian Escorts in Sholinganallur, Chennai",
  seoKeywordHighlights: true,
  skipHeroInternalLinks: true,
  heroParagraphs: [
    "Sholinganallur is a popular locality along Chennai's Old Mahabalipuram Road (OMR), known for its IT parks, modern residential communities, restaurants, and hotels. For adults exploring companionship options in this part of the city, Russian escorts in Sholinganallur, Chennai is a location-specific search that can help narrow down relevant profiles and listings.",
    "Foreign Escort provides a place to explore escort profiles and review available information before making contact. Whether you are looking for sophisticated company for a social evening, engaging conversation, or a planned outing, take time to understand each profile and communicate your expectations clearly.",
    "When browsing Russian escort profiles in Sholinganallur, consider the details provided, availability, personal preferences, and agreed arrangements. Clear communication helps create a comfortable experience built around mutual understanding and respect.",
  ],
  skipIntroBand: true,
  sections: [
    sholingSection(
      0,
      "Romantic Companionship for Memorable Moments",
      "Romance often begins with a welcoming atmosphere, interesting conversation, and the pleasure of sharing an enjoyable evening. For adults interested in romantic companionship in Sholinganallur, a thoughtfully planned outing can offer an opportunity to relax and enjoy a change from everyday routines.\n\nA candlelit dinner, a quiet conversation over coffee, or an evening spent discovering Chennai's dining scene can provide an elegant setting for connection. The most important elements are compatible expectations, mutual interest, and respect for personal boundaries.\n\nVisitors exploring Russian companions in Chennai can review available listings and communicate directly about preferences before making any arrangements. Being open about plans and expectations helps everyone understand what has been agreed upon.",
    ),
    sholingSection(
      1,
      "Sensual Evenings Filled with Charm and Chemistry",
      "A romantic evening can feel special when the setting, conversation, and company come together naturally. Soft lighting, elegant surroundings, and an unhurried dinner can create a relaxed atmosphere for adults who appreciate sophisticated companionship.\n\nPeople searching for sensual companionship in Sholinganallur may be interested in an experience that prioritises charm, engaging conversation, and a pleasant social atmosphere. Every interaction should be based on freely given consent, clearly communicated boundaries, and respect for individual choices.\n\nWhen exploring premium escort listings in Chennai, read the available profile information carefully and confirm the details before committing to any plans. Avoid assuming that a profile guarantees a particular experience; expectations should always be discussed directly.",
    ),
    sholingSection(
      2,
      "Explore Russian Escort Profiles in Sholinganallur",
      "Finding a suitable profile starts with understanding your preferences. Adults exploring Russian escorts in Sholinganallur, Chennai can review Russian escort listings in Sholinganallur, compare descriptions, and contact providers only through the details they have chosen to share.\n\nIf you are comparing Russian escorts near OMR, Chennai, consider location, availability, communication, and the terms discussed in advance. Avoid sending sensitive personal or financial information before verifying the legitimacy of a listing.",
      {
        samePageLink: { phrase: "Russian escorts in Sholinganallur, Chennai", paragraphIndex: 0 },
      },
    ),
    sholingSection(
      3,
      "Romantic Date Nights and Intimate Conversations",
      "A memorable date does not need an elaborate plan. A relaxed dinner, thoughtful conversation, or visit to a welcoming public venue can create space for people to get to know each other.\n\nFor adults exploring romantic escort experiences in Chennai, it is helpful to discuss the intended outing beforehand. Agree on the venue, schedule, costs, and expectations so that the experience feels comfortable for everyone involved.\n\nSholinganallur's position along the OMR corridor makes it convenient to explore nearby restaurants and cafés. Choosing a venue that suits both people can make an evening feel more personal without unnecessary pressure or unrealistic expectations.",
    ),
    sholingSection(
      4,
      "Luxury Hotels and Premium Stays Near Sholinganallur",
      "Sholinganallur and the surrounding OMR area have accommodation options for business travellers, visitors, and people planning a special occasion. Anyone considering a hotel meeting should check the property's guest policies, identification requirements, and booking conditions in advance.\n\nPeople searching for luxury companionship near Sholinganallur should remember that accommodation arrangements are separate from any escort listing. Confirm bookings directly with the hotel, respect its rules, and agree on meeting details with the other adult beforehand.\n\nFor privacy and peace of mind, use legitimate booking channels and avoid sharing unnecessary personal information with unverified contacts.",
    ),
    sholingSection(
      5,
      "Elegant Dining and Romantic Experiences in Chennai",
      "Chennai offers a range of dining experiences, from relaxed cafés to upscale restaurants. The OMR corridor and neighbouring areas provide choices for a casual meeting, a special dinner, or an evening away from a busy work schedule.\n\nThose exploring Russian escorts in Chennai for dinner companionship can plan a public meeting place that feels comfortable for both parties. Confirm the time and location in advance, and communicate any changes clearly.\n\nA pleasant setting, courteous conversation, and consideration for each other's preferences can contribute more to an enjoyable evening than an extravagant plan.",
    ),
    sholingSection(
      6,
      "Privacy, Comfort, and Mutual Respect",
      "A positive companionship experience begins with clear communication. Discuss expectations, availability, agreed costs, and boundaries before meeting. Both adults should be able to ask questions, decline an arrangement, or change their minds without pressure.\n\nWhen browsing Russian escort services in Sholinganallur, use verified contact details where possible and be cautious of profiles that make unrealistic promises or demand unusual advance payments. Meet in a safe setting, tell a trusted person about your plans if appropriate, and protect personal information.\n\nConsent and respect are essential throughout every interaction. A listing alone does not establish a person's identity, availability, or willingness to provide any particular service.",
    ),
    sholingSection(
      7,
      "Explore Nearby Attractions Around Sholinganallur",
      "Sholinganallur is well positioned for exploring Chennai's OMR neighbourhoods and nearby coastal destinations. Depending on your interests, you could plan a café visit, enjoy a restaurant meal, or explore attractions around the East Coast Road area.\n\nFor people searching for companionship near Sholinganallur and OMR, choosing a convenient public venue can simplify travel and make initial meetings more comfortable. Check local traffic and opening hours before heading out, particularly during busy evening periods.\n\nA flexible itinerary, realistic travel times, and clear communication can help make an outing more enjoyable.",
    ),
    sholingSection(
      8,
      "Find Your Preferred Companion in Sholinganallur",
      "Finding an appropriate listing is about more than searching by location alone. Read the available descriptions, communicate respectfully, and confirm the details that matter to you before making a decision.\n\nForeign Escort helps visitors explore Russian escort profiles in Sholinganallur, Chennai, alongside related location-based listings. Whether your interest is romantic conversation, dinner companionship, or a social outing, prioritise transparency, personal safety, and mutually agreed expectations.\n\nExplore the available profiles and choose carefully based on the information provided.",
      { linkForeignEscortHome: true, foreignEscortParagraphIndex: 1 },
    ),
  ],
  hotels: {
    layout: "showcaseOnMd",
    introEyebrow: "Where to stay",
    title: "Luxury Hotels Near Sholinganallur, Chennai",
    image: hotelH5,
    paragraphs: [
      "Sholinganallur sits along Chennai's OMR corridor, with access to business hubs, restaurants, and modern hotels. Whether you are visiting for work or planning an evening out, comparing luxury hotels near Sholinganallur, Chennai can help you choose a convenient base.",
      "The wider OMR stretch includes contemporary business hotels, expressway properties, and coastal resorts toward ECR. Before booking, check room availability, amenities, and guest policies directly with each property.",
      "If another adult will visit your room, confirm visitor registration requirements in advance. Hotel reservations are separate from any companionship listing, and all guests must follow the property's rules.",
    ],
    areasTitle: "Popular areas for hotels near Sholinganallur & OMR",
    areas: [
      {
        name: "Sholinganallur junction",
        description: "Central OMR access, dining, and mid-range to premium stays near IT parks.",
      },
      {
        name: "IT Expressway corridor",
        description: "Upscale business hotels and serviced options along the southern tech stretch.",
      },
      {
        name: "Perungudi–Thoraipakkam",
        description: "Neighbouring OMR localities with additional restaurants and accommodation choices.",
      },
      {
        name: "ECR & Covelong approach",
        description: "Coastal resort options for longer leisure stays south of the main OMR corridor.",
      },
    ],
    featuredTitle: "Recommended Hotels Near Sholinganallur & OMR",
    featuredHotels: [
      {
        name: "Novotel Chennai OMR",
        tagline: "Contemporary · OMR corridor",
        categoryBadge: "BUSINESS · PREMIUM",
        rating: 4.5,
        amenityPills: ["Dining", "Pool", "Meetings"],
        image: hotelH1,
        description:
          "Contemporary rooms and dining along Old Mahabalipuram Road—worth comparing for luxury hotels near Sholinganallur, Chennai and OMR business travel.",
        address: "Old Mahabalipuram Road (OMR), Chennai",
      },
      {
        name: "Fairfield by Marriott Chennai OMR",
        tagline: "Modern stay · tech corridor",
        categoryBadge: "VALUE · MODERN",
        rating: 4.3,
        amenityPills: ["Wi‑Fi", "Breakfast", "Parking"],
        image: hotelH2,
        description:
          "Modern accommodation for visitors on Chennai's technology corridor—check facilities, availability, and guest policies before you book.",
        address: "OMR, Chennai",
      },
      {
        name: "Vivanta Chennai, IT Expressway",
        tagline: "Upscale · IT Expressway",
        categoryBadge: "UPSCALE · OMR",
        rating: 4.6,
        amenityPills: ["Dining", "Gym", "Business lounge"],
        image: hotelH3,
        description:
          "Upscale setting along the IT Expressway—suited to visitors seeking comfortable accommodation near Sholinganallur and surrounding districts.",
        address: "IT Expressway, Chennai",
      },
      {
        name: "Taj Fisherman's Cove Resort & Spa",
        tagline: "Coastal resort · Covelong",
        categoryBadge: "5 STAR · COASTAL",
        rating: 4.7,
        amenityPills: ["Beach", "Spa", "Fine dining"],
        image: hotelH4,
        description:
          "Coastal resort atmosphere near Covelong for a special occasion or peaceful break from the city—confirm rates and policies on the official site.",
        address: "Covelong coast, near Chennai",
      },
    ],
    closingNote:
      "Confirm room rates, availability, visitor policies, and booking requirements directly with each hotel. These properties are options to research, not endorsements of any particular guest arrangement.",
    extraBlock: {
      title: "Plan a Relaxing Stay Near Sholinganallur",
      paragraphs: [
        "Whether you are exploring Russian escort listings in Sholinganallur or planning a special evening around the OMR corridor, choosing suitable accommodation can help make your visit more comfortable.",
        "Confirm room rates, availability, visitor policies, and booking requirements directly with each hotel before you travel.",
      ],
    },
    hotelFaq: {
      title: "FAQs About Hotels Near Sholinganallur",
      items: [
        {
          question: "Which hotels can I compare near Sholinganallur?",
          answer:
            "Options include Novotel Chennai OMR, Fairfield by Marriott Chennai OMR, Vivanta Chennai IT Expressway, and Taj Fisherman's Cove Resort & Spa. Compare locations, amenities, and current rates on official websites.",
        },
        {
          question: "How do I check visitor policies on OMR hotels?",
          answer:
            "Contact the property before booking and ask about guest registration, identification requirements, and visitor access. Policies differ between hotels.",
        },
        {
          question: "Are coastal resorts reachable from Sholinganallur?",
          answer:
            "Yes. ECR and Covelong resorts are within driving distance depending on traffic. Allow extra travel time when planning evening outings.",
        },
      ],
    },
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "Where can I find Russian escorts in Sholinganallur, Chennai?",
        answer:
          "You can browse the listings on Foreign Escort to explore available profiles associated with Sholinganallur. Check each listing's details and confirm availability directly.",
      },
      {
        question: "Are Russian escort profiles available near OMR?",
        answer:
          "Listings may cover Sholinganallur and other locations along Chennai's OMR corridor. Review current profiles to determine which areas they serve.",
      },
      {
        question: "Can I explore romantic companionship in Sholinganallur?",
        answer:
          "Adults can discuss mutually agreed plans for social outings, dinner, or conversation. Expectations and boundaries should be communicated clearly before meeting.",
      },
      {
        question: "Are there premium hotels near Sholinganallur?",
        answer:
          "Yes, the wider OMR area has hotels at different price points. Check official hotel websites for current rates, availability, and guest policies.",
      },
      {
        question: "How do I choose a Russian escort profile in Chennai?",
        answer:
          "Review the description, check the contact information, confirm availability, and discuss arrangements beforehand. Be cautious of misleading claims or suspicious payment requests.",
      },
      {
        question: "Can I arrange dinner companionship near Sholinganallur?",
        answer:
          "You can discuss a proposed social outing directly with the adult concerned, subject to their availability and agreement. Choose a suitable venue and confirm the details in advance.",
      },
      {
        question: "What should I know before contacting an escort listing?",
        answer:
          "Be respectful, communicate your expectations clearly, verify the listing where possible, and protect your personal information. All arrangements must be voluntary and consensual.",
      },
      {
        question: "Does Foreign Escort guarantee the availability of every profile?",
        answer:
          "No. Availability and profile accuracy may vary. Contact the listed provider to confirm current details before making plans.",
      },
    ],
  },
};
