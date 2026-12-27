import { Clock, MapPin, Phone, Star, Waves } from "lucide-react";
import { ECR_PAGE_IMAGES } from "@/constants/profileImages";
import type { CityAreaImage, CityAreaPageConfig } from "./types";

const ECR_SLUG = "ecr-russian-escorts";

const ecrSections = ECR_PAGE_IMAGES.sections;

function sectionPhoto(sections: CityAreaImage[], index: number) {
  const item = sections[index];
  return { image: item.src, imageAlt: item.alt };
}

export const ECR_AREA_PAGE: CityAreaPageConfig = {
  slug: ECR_SLUG,
  city: "Chennai",
  areaName: "ECR (East Coast Road)",
  areaShortName: "ECR",
  parentHubSlug: ECR_SLUG,
  parentHubLabel: "Chennai",
  parentHubHref: "/#locations",
  hideIntroHubFooter: true,
  pageClass: "city-area-page--ecr",
  heroImage: ECR_PAGE_IMAGES.hero.src,
  heroImageAlt: ECR_PAGE_IMAGES.hero.alt,
  rosterImages: ECR_PAGE_IMAGES.roster,
  heroEyebrow: "East Coast Road · Coastal Chennai",
  heroTitle: "Russian Escorts in ECR, Chennai",
  heroIntro:
    "East Coast Road connects Chennai's coastal neighbourhoods, resorts, and dining spots — a familiar stretch for weekend outings and relaxed evenings. Browse Russian escort listings in ECR with clear profile details, practical local context, and respectful communication before you make plans.",
  introTitle: "Listings, Hotels & Local Areas Along ECR",
  introBody: [],
  introRich: [
    [
      {
        text:
          "ECR, also known as East Coast Road, is one of Chennai's well-known stretches, connecting several coastal neighbourhoods and popular destinations. With its restaurants, resorts, cafés, and scenic surroundings, the area attracts residents and visitors looking for different leisure and companionship experiences. If you are exploring ",
      },
      { text: "Russian escort listings in ECR", href: `/${ECR_SLUG}` },
      {
        text:
          ", Chennai, it helps to have clear information about available profiles, services, and contact arrangements before making a decision.",
      },
    ],
    [
      {
        text:
          "Foreign Escort aims to make browsing location-based listings straightforward by helping visitors explore profiles and learn more about the options presented on the website. Taking time to review profile details and communicate respectfully can help you make an informed choice.",
      },
    ],
  ],
  sections: [
    {
      variant: "dark",
      eyebrow: "ECR listings",
      title: "Explore Russian Escort Services in ECR, Chennai",
      body:
        "ECR offers a varied setting for people looking to enjoy their free time in Chennai. From lively dining spots to quieter coastal destinations, the area has several options for adults planning a relaxed outing or social occasion. When browsing Russian escort listings in ECR, look for clear profile descriptions and accurate contact information.",
      ...sectionPhoto(ecrSections, 0),
      leftAside: {
        heading: "Coastal outcall along East Coast Road",
        body:
          "Resorts, boutique stays, and private residences from Neelankarai to Kovalam — share your preferred time and neighbourhood on WhatsApp. We help you compare profiles and confirm practical details before you travel.",
        ctaLabel: "Enquire for ECR",
        highlights: [
          { label: "Typical travel", value: "35–55 min from centre" },
          { label: "Peak evenings", value: "Fri – Sun · 7 PM onward" },
          { label: "Stay types", value: "Resorts · villas · hotels" },
          { label: "Desk", value: "WhatsApp · 24/7" },
        ],
      },
      subsections: [
        {
          title: "Read before you contact",
          body:
            "Read the available details carefully rather than relying on a headline alone. If a listing mentions particular arrangements, confirm the information directly before making plans.",
        },
        {
          title: "Clear listings, clearer expectations",
          body:
            "A useful listing should make it easy to understand what is offered and how to enquire. Clear communication from the beginning helps avoid misunderstandings and makes the process more comfortable for everyone involved.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Why visit",
      title: "Why ECR Is a Popular Destination in Chennai",
      body:
        "East Coast Road is known for its coastal scenery, restaurants, resorts, and entertainment options. Its connection to different parts of Chennai makes it a familiar destination for people planning weekend outings, short trips, or evening activities.",
      ...sectionPhoto(ecrSections, 1),
      subsections: [
        {
          title: "Neighbourhood variety",
          body:
            "The area includes several neighbourhoods and destinations with different atmospheres. Some visitors prefer busy dining areas, while others enjoy quieter surroundings away from the city centre.",
        },
        {
          title: "Plan the exact pin",
          body:
            "If you are unfamiliar with the area, check the exact location of a listing before travelling. Travel time can vary depending on traffic, the time of day, and the specific part of ECR you intend to visit.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Profiles",
      title: "Meet Our Russian Escort Profiles in ECR",
      body:
        "When browsing Russian escort profiles, start by reading the information provided on each listing. Descriptions, photographs, location details, and contact methods can help you understand whether a profile meets your expectations.",
      subsections: [
        {
          title: "Verify what you see",
          body:
            "Avoid making decisions based solely on promotional claims. If something is unclear, ask polite and direct questions before arranging a meeting. Confirm that photographs and profile information are current and accurate.",
        },
        {
          title: "Respectful browsing",
          body:
            "Foreign Escort provides a place to explore location-specific listings. Visitors should independently verify the details of any listing and ensure that all arrangements involve consenting adults.",
        },
      ],
      bodyRich: [
        { text: "Browse " },
        { text: "Russian escorts in ECR", href: `/${ECR_SLUG}` },
        { text: " and compare profiles before you message." },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Companionship",
      title: "Companionship Options Available in ECR",
      body:
        "People looking for companionship may have different expectations depending on their plans, personal preferences, and the setting they have in mind. Some may be interested in conversation and social company, while others may want to explore adult companionship options.",
      ...sectionPhoto(ecrSections, 2),
      bullets: [
        {
          title: "Understand stated services",
          body: "Take time to understand the stated services and any conditions that apply before contacting a listing.",
        },
        {
          title: "Ask in advance",
          body: "Ask about relevant details in advance instead of making assumptions about what is included.",
        },
        {
          title: "Consent and boundaries",
          body: "All arrangements should be voluntary, transparent, and respectful of personal boundaries.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Before you book",
      title: "What to Know Before Choosing an Escort Service in ECR",
      body:
        "Choosing a listing carefully can help you avoid confusion and make better-informed decisions. Start by reviewing the profile and checking whether the contact details and location information appear consistent.",
      bullets: [
        { title: "Review the profile", body: "Read the description and available information thoroughly." },
        { title: "Confirm details", body: "Ask about availability, location, and arrangements before making plans." },
        { title: "Respect boundaries", body: "Ensure that all communication and proposed activities are consensual." },
        {
          title: "Be cautious with payments",
          body: "Avoid sending advance payments without appropriate verification, and be wary of pressure or unusual payment requests.",
        },
        {
          title: "Protect personal information",
          body: "Do not share passwords, financial credentials, or unnecessary sensitive details.",
        },
        { title: "Follow local laws", body: "Make sure any proposed arrangement complies with applicable laws and regulations." },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Privacy",
      title: "Privacy, Respect, and Professional Communication",
      body:
        "Privacy and respectful communication matter when exploring adult companionship listings. Keep initial enquiries polite, ask only relevant questions, and respect the other person's decision if they are unavailable or decline a request.",
      subsections: [
        {
          title: "Stay cautious online",
          body:
            "Avoid sharing personal documents or financial information unless there is a legitimate and clearly understood reason. Be cautious when communicating through unfamiliar links or accounts.",
        },
        {
          title: "Consent first",
          body:
            "Consent is essential in every interaction. All parties should be adults, freely agree to any arrangements, and feel comfortable setting boundaries.",
        },
      ],
    },
    {
      variant: "dark",
      eyebrow: "Hotels & stays",
      title: "Hotels and Resorts Near ECR, Chennai",
      body:
        "East Coast Road is known for its coastal resorts, boutique stays, and hotels that appeal to visitors looking to relax away from the busy city centre. Before booking, check the property's location, room availability, amenities, and guest policies.",
      ...sectionPhoto(ecrSections, 3),
      subsections: [
        {
          title: "Neelankarai",
          body: "A coastal neighbourhood with residential surroundings and nearby dining options.",
        },
        {
          title: "Injambakkam",
          body: "Known for its proximity to beachside destinations and leisure attractions.",
        },
        {
          title: "Kovalam",
          body: "An option for visitors interested in coastal stays farther south of central Chennai.",
        },
        {
          title: "Muttukadu",
          body: "Known for waterfront attractions and resorts in the wider ECR area.",
        },
      ],
      bodyRich: [
        {
          text:
            "If you are arranging a meeting with another adult, confirm that the property permits visitors and follow its identification, check-in, and guest-registration requirements. Respect the hotel's rules and ensure that all arrangements are consensual and lawful.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "Local search",
      title: "How to Find Escort Listings in ECR, Chennai",
      body:
        "Finding relevant listings starts with using a clear location-based search. Searching for terms such as Russian escorts in ECR, Chennai can help narrow results to the area you are interested in.",
      ...sectionPhoto(ecrSections, 4),
      subsections: [
        {
          title: "Compare profiles",
          body:
            "Once you find a relevant page, compare the available profiles rather than contacting the first listing you see. Check whether the description includes useful information and whether the location is specific enough for your plans.",
        },
        {
          title: "Confirm before you travel",
          body:
            "Clarify practical details before travelling, including the meeting location, availability, and any agreed terms. Do not assume that a listing is current simply because it appears in search results.",
        },
        {
          title: "Nearby neighbourhoods",
          body:
            "Depending on your plans, you may also want to explore listings associated with nearby areas such as Neelankarai, Injambakkam, Akkarai, and Kovalam. Including the neighbourhood name alongside your main keyword can help you find more relevant local information.",
        },
      ],
    },
    {
      variant: "pink",
      eyebrow: "Coastal evenings",
      title: "Romantic Companionship & Memorable Evenings on ECR",
      body:
        "ECR offers a relaxed coastal atmosphere for adults looking to enjoy good company — from dining by the sea to unhurried conversation in welcoming surroundings. Genuine connection, mutual attraction, and respect help create a comfortable companionship experience.",
      ...sectionPhoto(ecrSections, 5),
      subsections: [
        {
          title: "Discover a more intimate side of ECR",
          body:
            "Beyond its scenic coastline, ECR is known for stylish restaurants, leisure destinations, and peaceful surroundings — an inviting setting to connect and enjoy quality time together.",
        },
        {
          title: "Evenings along East Coast Road",
          body:
            "A relaxed dinner, a coastal café, or popular leisure spots can turn an ordinary evening into something more memorable when plans are thoughtful and expectations are clear.",
        },
        {
          title: "Luxury stays & getaways",
          body:
            "From upscale hotels to coastal resorts, check room availability, visitor policies, and identification requirements directly with the property before booking.",
        },
        {
          title: "Private, relaxing moments",
          body:
            "Privacy should always go hand in hand with mutual consent, clear expectations, and respect for personal boundaries.",
        },
        {
          title: "Special occasions",
          body:
            "Whether celebrating a birthday, planning a dinner, or enjoying a quiet evening out, review profile details carefully and discuss expectations in advance.",
        },
      ],
    },
    {
      variant: "beige",
      eyebrow: "FAQ",
      title: "Frequently Asked Questions About Russian Escorts in ECR",
      body: "Quick answers to common questions about browsing listings and planning a visit along East Coast Road.",
      subsections: [
        {
          title: "How can I find Russian escort listings in ECR?",
          body:
            "Search using the location and service terms you are interested in, then review the available profiles carefully. Confirm the accuracy of listing information before relying on it.",
        },
        {
          title: "Where is ECR located in Chennai?",
          body:
            "East Coast Road is a coastal route extending south from Chennai through several residential areas and destinations. The distance and travel time depend on your starting point and destination.",
        },
        {
          title: "What should I check before contacting a listing?",
          body:
            "Review the profile description, location, contact details, and stated arrangements. Ask relevant questions, protect your personal information, and be cautious about unusual payment requests.",
        },
        {
          title: "How can I confirm service details and availability?",
          body:
            "Contact the listing through its stated communication channel and ask for confirmation before travelling. Availability and arrangements may change, so do not rely on outdated information.",
        },
      ],
    },
  ],
  sidebar: [
    {
      type: "rows",
      title: "ECR desk",
      icon: Clock,
      rows: [
        { label: "Availability", value: "24/7 enquiries" },
        { label: "Evening peak", value: "7 PM – 1 AM" },
        { label: "Weekends", value: "Resort & villa demand" },
      ],
    },
    {
      type: "rows",
      title: "Coastal coverage",
      icon: MapPin,
      rows: [
        { label: "Neelankarai", value: "North ECR" },
        { label: "Injambakkam", value: "Beach corridor" },
        { label: "Kovalam", value: "South ECR" },
        { label: "Muttukadu", value: "Waterfront stays" },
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
      title: "Popular along ECR",
      icon: Star,
      items: [
        "Resort & villa outcall",
        "Coastal dinner dates",
        "Weekend companionship",
        "Overnight stays",
        "Private residence visits",
        "Russian & international profiles",
      ],
    },
    {
      type: "list",
      title: "Plan your route",
      icon: Waves,
      items: [
        "Confirm exact neighbourhood pin",
        "Check resort visitor policy",
        "Allow extra time for ECR traffic",
        "Compare profiles before messaging",
      ],
    },
  ],
  finalCta: {
    title: "Plan your ECR evening with clarity",
    body:
      "Share your preferred neighbourhood, timing, and the kind of companionship you have in mind. Our desk helps you review profiles, confirm practical details, and keep communication respectful and private.",
  },
  seo: {
    title: "Russian Escorts in ECR Chennai | Hotels & Local Guide",
    description:
      "Explore Russian escort listings in ECR, Chennai, and discover nearby hotels, resorts, and popular local areas for a convenient visit",
    keywords: "ECR escorts, Russian escorts ECR, beach escorts Chennai, weekend companion ECR",
  },
};
