import model1 from "@/assets/models/1.jpg";
import model2 from "@/assets/models/2.jpg";
import model3 from "@/assets/models/3.jpg";
import model4 from "@/assets/models/4.jpg";
import model5 from "@/assets/models/5.jpg";
import model6 from "@/assets/models/6.jpg";
import H1 from "@/assets/hotels/h1.jpg";
import H3 from "@/assets/hotels/h3.jpg";
import H2 from "@/assets/hotels/h2.jpg";

import thePark1 from "@/assets/The Park/1.jpeg";
import thePark2 from "@/assets/The Park/2.jpeg";
import thePark3 from "@/assets/The Park/3.jpeg";
import thePark4 from "@/assets/The Park/4.jpeg";

import tajCoromandel1 from "@/assets/Taj Coromondel/1.jpeg";
import tajCoromandel2 from "@/assets/Taj Coromondel/2.jpeg";
import tajCoromandel3 from "@/assets/Taj Coromondel/3.jpeg";
import tajCoromandel4 from "@/assets/Taj Coromondel/4.jpeg";
import tajBangaloreHero from "@/assets/bangalore/7.png";
import type { RichTextPart } from "@/lib/richText";
import { applyHotelSeoToCatalog } from "@/lib/hotelSeoLinks";

export type HotelSectionContent = {
    eyebrow: string;
    title: string;
    body: string;
    bodyParts?: RichTextPart[];
    image: string;
};

export type HotelContent = {
    slug: string;
    name: string;
    shortName: string;
    area: string;
    image: string;
    intro: string;
    introParts?: RichTextPart[];
    sections: HotelSectionContent[];
};

const HOTELS_RAW: HotelContent[] = [
    {
        slug: "the-park-hotel-nearby-escorts",
        name: "The Park Hotel",
        shortName: "The Park",
        area: "Nungambakkam",
        image: thePark1,
        intro: "Arrange polished, discreet Russian Escorts near The Park Hotel with a concierge team that keeps your timing, preferences and hotel coordination simple.",
        sections: [
            { eyebrow: "Nungambakkam", title: "Companionship near The Park Chennai", body: "The Park sits in Nungambakkam, close to restaurants, offices and other central hotels. Share your check-in time and preferred duration, and the desk will confirm companions who can attend.", image: thePark2 },
            { eyebrow: "Hotel outcall", title: "A discreet visit planned around your stay", body: "Business travellers often want a dinner companion or a later hotel visit after meetings. We coordinate timing privately and ask you to follow the hotel's visitor policy.", image: thePark3 },
            { eyebrow: "Booking", title: "Current profiles and clear rates", body: "Review current photographs, confirm the rate, and share the room details only when you are ready. The desk keeps communication direct from the first message.", image: thePark4 },
        ],
    },
    {
        slug: "ramada-egmore-nearby-escorts",
        name: "Ramada Egmore",
        shortName: "Ramada Egmore",
        area: "Egmore",
        image: model2,
        intro: "Discover discreet companion bookings near Ramada Egmore, coordinated for business travellers, dinner plans and private hotel evenings.",
        sections: [
            { eyebrow: "Egmore", title: "Companion bookings near Ramada Egmore", body: "Ramada Egmore is convenient for rail arrivals and central Chennai plans. The desk can arrange a companion around your check-in, dinner or a quieter hotel evening.", image: model1 },
            { eyebrow: "Coordination", title: "Clear availability for hotel guests", body: "Send the date, duration and preferred style of evening. We reply with current profiles and a confirmed arrival window.", image: model5 },
            { eyebrow: "Privacy", title: "Simple details, handled privately", body: "Communication stays with the booking desk. Companions arrive professionally presented and follow the hotel's visitor rules.", image: model6 },
        ],
    },
    {
        slug: "taj-coromandel-nearby-escorts",
        name: "Taj Coromandel",
        shortName: "Taj Coromandel",
        area: "Nungambakkam",
        image: tajCoromandel1,
        intro: "Book an elegant companion near Taj Coromandel with a private concierge experience built around hotel stays, fine dining and social occasions.",
        sections: [
            { eyebrow: "Nungambakkam", title: "Companions for a Taj Coromandel stay", body: "Taj Coromandel is a five-star hotel in Nungambakkam with restaurants, a spa and central access. Guests often book a dinner companion or a private hotel visit around that stay.", image: tajCoromandel2 },
            { eyebrow: "Private booking", title: "A straightforward first booking", body: "If this is your first enquiry, share the date, duration and preferred style of evening. The desk returns with current availability and a confirmed rate.", image: tajCoromandel3 },
            { eyebrow: "Flexible packages", title: "Short dates, dinners and overnight stays", body: "Choose a package that matches your schedule. Rates are discussed before confirmation, and the companion is briefed on timing and location.", image: tajCoromandel4 },
        ],
    },
    {
        slug: "taj-club-house-nearby-escorts",
        name: "Taj Club House",
        shortName: "Taj Club House",
        area: "Mount Road",
        image: model4,
        intro: "Plan discreet companionship near Taj Club House with flexible timing, verified profiles and a concierge team available throughout Chennai.",
        sections: [
            { eyebrow: "Mount Road", title: "A considered hotel booking experience", body: "Our team helps coordinate a companion for business dinners, private events or a relaxed evening near Mount Road.", image: model2 },
            { eyebrow: "Flexible packages", title: "Choose the pace that suits you", body: "Select a short date, an evening booking or a longer arrangement based on your schedule and preferred style of companionship.", image: model5 },
            { eyebrow: "Discreet support", title: "The details stay simple", body: "From your first message to the final confirmation, we keep communication direct, respectful and private.", image: model3 },
        ],
    },
    {
        slug: "the-leela-palace-nearby-escorts",
        name: "The Leela Palace Chennai",
        shortName: "Leela Palace",
        area: "MRC Nagar, Adyar",
        image: model5,
        intro: "Arrange a premium companion near The Leela Palace Chennai in MRC Nagar, with polished service, flexible packages and confidential concierge support.",
        sections: [
            { eyebrow: "MRC Nagar", title: "Companionship at The Leela Palace Chennai", body: "The Leela Palace Chennai is a sea-facing five-star hotel in MRC Nagar, on the Adyar side of the city. It is not an airport hotel. Guests staying here often want a dinner companion or a discreet hotel visit coordinated around the property.", image: model6 },
            { eyebrow: "Sea-facing stay", title: "Evenings planned around the hotel", body: "Share whether you want dinner, conversation or a private suite evening. The desk confirms a companion who can attend and briefs her on timing and arrival.", image: model2 },
            { eyebrow: "Overnight", title: "Overnight bookings with clear rates", body: "Overnight packages can be arranged when the companion is available. Hotel room charges are separate and booked directly with the property. Visitor rules should be confirmed with the hotel.", image: model1 },
        ],
    },
    {
        slug: "crown-plaza-nearby-escorts",
        name: "Crowne Plaza Chennai",
        shortName: "Crowne Plaza",
        area: "Guindy",
        image: model6,
        intro: "Arrange a discreet companion near Crowne Plaza Chennai with flexible timing and clear concierge support for business and leisure stays.",
        sections: [
            { eyebrow: "Guindy stays", title: "A comfortable plan around your schedule", body: "Choose a companion for dinner, conversation or private time while our team coordinates the details around your hotel stay.", image: model2 },
            { eyebrow: "Easy selection", title: "Current profiles, clearly shared", body: "Our concierge sends verified availability based on your preferred date, duration and style of evening.", image: model4 },
            { eyebrow: "Private service", title: "Support from enquiry to confirmation", body: "We keep your booking organised, direct and discreet so you can focus on enjoying your time in Chennai.", image: model1 },
        ],
    },
    {
        slug: "hotel-savera-nearby-escorts",
        name: "Hotel Savera",
        shortName: "Hotel Savera",
        area: "Mylapore",
        image: model1,
        intro: "Find a polished companion near Hotel Savera with a discreet booking desk for dinner dates, social plans and private evenings.",
        sections: [
            { eyebrow: "Mylapore", title: "Companionship close to the city centre", body: "Our team helps you choose a suitable international profile for plans around Mylapore and central Chennai.", image: model3 },
            { eyebrow: "Flexible timing", title: "Built around your hotel stay", body: "Share your timing and duration, and we will return with clear availability and a straightforward next step.", image: model5 },
            { eyebrow: "Concierge care", title: "A private, considered experience", body: "Every enquiry is handled respectfully, with details coordinated before your companion arrives.", image: model2 },
        ],
    },
    {
        slug: "hyatt-regency-nearby-escorts",
        name: "Hyatt Regency Chennai",
        shortName: "Hyatt Regency",
        area: "Teynampet",
        image: model4,
        intro: "Plan an elegant companion booking near Hyatt Regency Chennai with international profiles, flexible packages and a responsive concierge team.",
        sections: [
            { eyebrow: "Teynampet", title: "Companion bookings near Hyatt Regency Chennai", body: "Hyatt Regency Chennai is a five-star hotel in Teynampet, close to Anna Salai and central offices. The desk can arrange a companion for dinner, an event or a private hotel evening.", image: H1 },
            { eyebrow: "Hotel outcall", title: "Profiles suited to a five-star stay", body: "Share the occasion and duration. We return with current Russian and international profiles and confirm the rate before the meeting.", image: H3 },
            { eyebrow: "Coordination", title: "Timing that fits your hotel schedule", body: "Arrival is planned around check-in and the hotel's visitor policy. Communication stays private from the first message.", image: model3 },
        ],
    },
    {
        slug: "hablis-nearby-escorts",
        name: "Hablis Chennai",
        shortName: "Hablis",
        area: "Guindy",
        image: model2,
        intro: "Book discreet companionship near Hablis Chennai with a simple enquiry process and concierge support tailored to your stay.",
        sections: [
            { eyebrow: "Near the airport corridor", title: "Convenient planning for travellers", body: "Our team helps business and leisure travellers arrange a companion around arrivals, dinners and open evening time.", image: model4 },
            { eyebrow: "Private communication", title: "A booking flow with less friction", body: "Send your preferences once and receive clear profile and timing options from the booking desk.", image: model5 },
            { eyebrow: "Flexible options", title: "Short dates or longer evenings", body: "Select a package that matches your schedule, with support available before and during coordination.", image: model1 },
        ],
    },
    {
        slug: "marriott-courtyard-nearby-escorts",
        name: "Marriott Courtyard Chennai",
        shortName: "Marriott Courtyard",
        area: "Teynampet",
        image: model5,
        intro: "Arrange a refined companion near Marriott Courtyard Chennai with private coordination for business stays, dinners and events.",
        sections: [
            { eyebrow: "Business district", title: "A companion that fits the occasion", body: "Choose a profile suited to a social dinner, a business trip or a quiet evening during your Chennai stay.", image: model2 },
            { eyebrow: "Concierge matching", title: "International profiles, thoughtfully shared", body: "Our team listens to your requirements and returns with suitable current availability.", image: model6 },
            { eyebrow: "Hotel support", title: "Simple details, handled privately", body: "We coordinate your timing and preferences with clear communication from the first message.", image: model3 },
        ],
    },
    {
        slug: "ibis-city-centre-nearby-escorts",
        name: "Ibis City Centre Chennai",
        shortName: "Ibis City Centre",
        area: "Royapettah",
        image: model3,
        intro: "Discover flexible companion bookings near Ibis City Centre Chennai, with a discreet concierge team available around your schedule.",
        sections: [
            { eyebrow: "City centre", title: "A relaxed way to plan your evening", body: "Our booking team helps you find a companion for dinner, conversation, events or private hotel time.", image: model1 },
            { eyebrow: "Quick coordination", title: "Availability without the guesswork", body: "Share your date and preferred duration to receive clear options from our current roster.", image: model4 },
            { eyebrow: "Discreet support", title: "A booking experience built for comfort", body: "We keep communication direct and respectful while arranging the practical details of your evening.", image: model6 },
        ],
    },
    {
        slug: "holiday-inn-express-nearby-escorts",
        name: "Holiday Inn Express Chennai",
        shortName: "Holiday Inn Express",
        area: "Guindy",
        image: model6,
        intro: "Plan a discreet companion booking near Holiday Inn Express Chennai with flexible timing and a concierge team that understands short stays.",
        sections: [
            { eyebrow: "Short stays", title: "Companion bookings near Holiday Inn Express Chennai", body: "Holiday Inn Express Chennai is a practical hotel for short business and transit stays in Guindy. The desk can arrange a companion around arrival, dinner or a later hotel visit.", image: model5 },
            { eyebrow: "Simple booking", title: "Current availability for hotel guests", body: "Send the date, duration and preferred style of evening. We reply with current profiles and a confirmed arrival window.", image: model2 },
            { eyebrow: "Flexible evenings", title: "Short dates or longer bookings", body: "Choose a package that matches your schedule. Rates are confirmed in advance, and the companion follows the hotel's visitor policy.", image: model4 },
        ],
    },
    {
        slug: "taj-bangalore-nearby-escorts",
        name: "Taj Bangalore",
        shortName: "Taj Bangalore",
        area: "Kempegowda International Airport",
        image: tajBangaloreHero,
        intro:
            "Book discreet companionship near Taj Bangalore and Kempegowda International Airport with verified profiles, flexible timing and a private concierge desk for travellers and hotel guests.",
        introParts: [
            { text: "Book discreet companionship " },
            {
                text: "near Taj Bangalore and Kempegowda International Airport",
                highlight: true,
            },
            {
                text: " with verified profiles, flexible timing and a private concierge desk for travellers and hotel guests.",
            },
        ],
        sections: [
            {
                eyebrow: "Airport corridor",
                title: "Escorts near Taj Bangalore for layovers and business stays",
                body:
                    "Whether you are arriving after a long flight or hosting a high-profile evening near the airport, our concierge coordinates verified companions for discreet hotel outcall. Share your timing, duration and preferences — we return with clear availability matched to your stay at Taj Bangalore.",
                image: H2,
            },
            {
                eyebrow: "Private booking",
                title: "Independent companions with direct, discreet coordination",
                body:
                    "Premium clients choose us for straightforward communication, elegant presentation and companions who understand luxury hotel etiquette. Every enquiry is handled privately from first message to confirmation.",
                image: H1,
            },
            {
                eyebrow: "24/7 desk",
                title: "Russian and international profiles near Bangalore Airport",
                body:
                    "From dinner companionship to a private suite evening, our roster includes Russian and international escorts suited to airport-zone hotels. Contact the desk on WhatsApp for same-day availability when plans change at the last minute.",
                bodyParts: [
                    {
                        text: "From dinner companionship to a private suite evening, our roster includes ",
                    },
                    { text: "Russian and international escorts", highlight: true },
                    {
                        text: " suited to airport-zone hotels. Contact the desk on WhatsApp for same-day availability when plans change at the last minute.",
                    },
                ],
                image: H3,
            },
        ],
    },
];

export const HOTELS = applyHotelSeoToCatalog(HOTELS_RAW);

export const HOTEL_BY_SLUG = Object.fromEntries(HOTELS.map((hotel) => [hotel.slug, hotel])) as Record<string, HotelContent>;