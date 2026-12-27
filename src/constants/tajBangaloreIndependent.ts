import tajBangaloreOne from "@/assets/taj bangalore/1.png";
import tajBangaloreTwo from "@/assets/taj bangalore/2.png";
import type { RichTextPart } from "@/lib/richText";

export const TAJ_BANGALORE_INDEPENDENT = {
    slug: "taj-bangalore-nearby-escorts",
    eyebrow: "Independent · luxury hotel",
    title: "Independent escorts near Taj Bangalore",
    imagePrimary: tajBangaloreOne,
    imageSecondary: tajBangaloreTwo,
    imagePrimaryAlt: "Independent escort companion for discreet evenings near Taj Bangalore",
    imageSecondaryAlt: "Elite Bangalore escort profile for Taj Bangalore hotel guests",
    paragraphs: [
        "Guests staying at Taj Bangalore often want a companion coordinated around the hotel rather than a trip into the city. The desk shares current independent profiles, confirms availability, and keeps the booking discreet.",
        "Finding a high-end escort near you has never been easier. We provide a safe, secure, and highly discreet platform to browse local listings and explore profiles published by elite companions. ",
    ] as const,
    closingParts: [
        {
            text: "Whether you want a dinner companion, a date for a professional event, or a quieter hotel evening, share your timing and preferred style of booking. Ask the desk about a ",
        },
        {
            text: "Taj Bangalore independent escort",
            emphasis: true,
        },
        { text: " who can attend." },
    ] satisfies RichTextPart[],
};
