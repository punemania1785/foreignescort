import { createFileRoute, notFound, useParams, redirect } from "@tanstack/react-router";
import { HotelPage } from "@/components/HotelPage";
import { BangalorePage } from "@/components/BangalorePage";
import { PUNE_EDITORIAL_SECTIONS, PUNE_PAGE, PUNE_STEPS } from "@/constants/pune";
import { HOTEL_BY_SLUG } from "@/constants/hotels";
import {
    HOTEL_SLUG_REDIRECTS,
    LEGACY_PAGE_REDIRECTS,
    resolveCanonicalLocationSlug,
} from "@/constants/redirects";
import { getPageSeo } from "@/constants/seo";
import { buildPageHead, getPageOgImage } from "@/lib/openGraph";
import { ChennaiLocationPage } from "@/routes/chennai/$location";
import { BlogIndexPage } from "@/routes/blog/index";
import { CityAreaPage } from "@/components/city-area/CityAreaPage";
import { isCityAreaPageSlug } from "@/constants/cityAreaPages/registry";
import { CHENNAI_LOCATION_SLUG_SET } from "@/constants/chennaiLocationSlugs";
import { BLOG_INDEX_PAGE_META } from "@/constants/pageMeta";

const VALID_CHENNAI_SLUGS = new Set([
    ...CHENNAI_LOCATION_SLUG_SET,
    "omr",
    "t-nagar",
    "anna-nagar",
]);

function isValidSlug(slug: string | undefined): boolean {
    if (!slug) return false;
    const lower = slug.toLowerCase();
    if (lower.includes("goa")) return false;
    if (lower === "blog" || lower === "russian-escorts-in-bangalore" || lower === "russian-escorts-in-pune") return true;
    if (Boolean(HOTEL_BY_SLUG[lower])) return true;
    if (VALID_CHENNAI_SLUGS.has(lower)) return true;
    if (isCityAreaPageSlug(lower)) return true;
    return false;
}

export const Route = createFileRoute("/$location")({
    beforeLoad: ({ params }) => {
        const rawLocation = params.location?.toLowerCase();
        if (!rawLocation) {
            throw notFound();
        }

        if (rawLocation.includes("goa")) {
            throw redirect({
                to: "/",
                statusCode: 301,
                replace: true,
            });
        }

        if (rawLocation.startsWith("wp-admin") || rawLocation.startsWith("wp-content")) {
            throw redirect({
                to: "/",
                statusCode: 301,
                replace: true,
            });
        }

        const legacyTarget = LEGACY_PAGE_REDIRECTS[rawLocation];
        if (legacyTarget) {
            throw redirect({
                to: legacyTarget,
                statusCode: 301,
                replace: true,
            });
        }

        if (HOTEL_SLUG_REDIRECTS[rawLocation]) {
            throw redirect({
                to: "/$location",
                params: { location: HOTEL_SLUG_REDIRECTS[rawLocation] },
                statusCode: 301,
                replace: true,
            });
        }

        const canonical = resolveCanonicalLocationSlug(rawLocation);
        if (canonical !== rawLocation) {
            throw redirect({
                to: "/$location",
                params: { location: canonical },
                statusCode: 301,
                replace: true,
            });
        }

        if (!isValidSlug(params.location)) {
            throw notFound();
        }
    },
    head: ({ params }) => {
        const canonicalSlug = resolveCanonicalLocationSlug(params.location ?? "");

        if (!isValidSlug(canonicalSlug)) {
            return {
                meta: [
                    { title: "404 - Page Not Found" },
                    { name: "robots", content: "noindex, nofollow" },
                ],
            };
        }
        if (canonicalSlug === "blog") {
            return buildPageHead({
                title: BLOG_INDEX_PAGE_META.title,
                description: BLOG_INDEX_PAGE_META.description,
                ogTitle: BLOG_INDEX_PAGE_META.ogTitle,
                keywords: BLOG_INDEX_PAGE_META.keywords,
                path: "/blog",
            });
        }
        const seo = getPageSeo(canonicalSlug);
        return buildPageHead({
            title: seo.title,
            description: seo.description,
            keywords: seo.keywords,
            robots: seo.robots,
            path: `/${canonicalSlug}`,
            image: getPageOgImage(canonicalSlug),
            imageAlt: seo.title,
        });
    },
    component: RootSlugPage,
});

function RootSlugPage() {
    const { location } = useParams({ from: "/$location" });
    const canonicalSlug = resolveCanonicalLocationSlug(location);
    if (!isValidSlug(canonicalSlug)) {
        throw notFound();
    }
    if (canonicalSlug === "blog") return <BlogIndexPage />;
    if (canonicalSlug === "russian-escorts-in-bangalore") return <BangalorePage />;
    if (canonicalSlug === "russian-escorts-in-pune")
        return <BangalorePage page={PUNE_PAGE} steps={PUNE_STEPS} editorialSections={PUNE_EDITORIAL_SECTIONS} />;
    if (HOTEL_BY_SLUG[canonicalSlug]) return <HotelPage slug={canonicalSlug} />;
    if (isCityAreaPageSlug(canonicalSlug)) return <CityAreaPage slug={canonicalSlug} />;
    return <ChennaiLocationPage />;
}
