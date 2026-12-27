import { SITE_ORIGIN } from "@/lib/canonical";
import { FOOTER } from "@/constants/homepage";

export const SITE_PHONE = "+917330004111";
export const SITE_TELEGRAM = "https://telegram.me/MrX1406";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Foreign Escorts",
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/favicon.png`,
    telephone: SITE_PHONE,
    areaServed: ["Chennai", "Bangalore", "Pune"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_PHONE,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Foreign Escorts",
    url: SITE_ORIGIN,
    image: `${SITE_ORIGIN}/laptop-hero.webp`,
    telephone: SITE_PHONE,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Chennai" },
      { "@type": "City", name: "Bangalore" },
      { "@type": "City", name: "Pune" },
    ],
    openingHours: "Mo-Su 00:00-23:59",
    description: FOOTER.tagline,
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    image: input.image,
    datePublished: input.datePublished,
    author: {
      "@type": "Organization",
      name: "Foreign Escorts",
    },
    publisher: {
      "@type": "Organization",
      name: "Foreign Escorts",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/favicon.png`,
      },
    },
    mainEntityOfPage: `${SITE_ORIGIN}${input.path}`,
  };
}
