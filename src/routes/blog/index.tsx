import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  Clock,
  Calendar,
  Sparkles,
  BookOpen,
  Building2,
  MapPin,
  ShieldCheck,
  Search,
  MessageCircle,
  Send,
} from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { Footer as SiteFooter } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BLOG_POSTS } from "@/constants/blog";
import { fadeUp } from "@/lib/section-motion";
import { buildPageHead } from "@/lib/openGraph";
import { BLOG_INDEX_PAGE_META } from "@/constants/pageMeta";

export const Route = createFileRoute("/blog/")({
  head: () =>
    buildPageHead({
      title: BLOG_INDEX_PAGE_META.title,
      description: BLOG_INDEX_PAGE_META.description,
      ogTitle: BLOG_INDEX_PAGE_META.ogTitle,
      keywords: BLOG_INDEX_PAGE_META.keywords,
      path: "/blog",
    }),
  component: BlogIndexPage,
});

const CATEGORIES = [
  "All Articles",
  "Russian Escorts",
  "Hotel Guides",
  "Chennai Hotspots",
  "VIP Lifestyle",
] as const;

export function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Articles");
  const [searchQuery, setSearchQuery] = useState("");
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === "All Articles" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = BLOG_POSTS.find((post) => post.featured) ?? BLOG_POSTS[0];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#c9a96e] selection:text-black">
      <SiteHeader variant="solid" activeLabel="Blog" showActions />

      {/* MAIN CONTENT */}
      <main className="pt-28 md:pt-36">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-white/10 pb-16 md:pb-24">
          <div
            className="pointer-events-none absolute left-1/2 -top-24 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#c9a96e]/[0.06] blur-[140px]"
            aria-hidden
          />

          <div className="relative mx-auto max-w-7xl px-6 md:px-10">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
              className="max-w-3xl"
            >
              <motion.div variants={fadeUp} className="mb-5">
                <Breadcrumbs
                  items={[
                    { label: "Home", href: "/" },
                    { label: "Journal & Guides", href: "/blog" },
                  ]}
                />
              </motion.div>
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.04] px-3.5 py-1.5 text-[0.7rem] uppercase tracking-[0.35em] text-white/80 backdrop-blur-sm"
              >
                <Sparkles size={13} className="text-[#c9a96e]" />
                The Exclusive Journal & Guides
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-6 font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl font-light"
              >
                Insights into <span className="italic text-[#d8c58b]">Luxury</span> Companionship
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 text-base md:text-lg leading-relaxed text-white/70 max-w-2xl font-sans"
              >
                Expert guides on booking verified Russian models in Chennai, 5-star hotel suite
                etiquette, prime neighborhood arrival times, and confidential outcall coordination.
              </motion.p>
            </motion.div>

            {/* SEARCH & FILTERS */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-12 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between pt-8 border-t border-white/10"
            >
              {/* Category pills */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-xs uppercase tracking-wider transition-all duration-200 border ${
                      selectedCategory === cat
                        ? "border-[#c9a96e] bg-[#c9a96e]/15 text-[#c9a96e] font-semibold"
                        : "border-white/15 bg-white/[0.02] text-white/60 hover:text-white hover:border-white/30"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search bar */}
              <div className="relative w-full md:w-72">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40"
                />
                <input
                  type="text"
                  placeholder="Search articles & topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#0d0d0d] border border-white/15 pl-10 pr-4 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#c9a96e] transition-colors"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURED ARTICLE HIGHLIGHT */}
        {featuredPost && selectedCategory === "All Articles" && !searchQuery && (
          <section className="border-b border-white/10 py-14 md:py-20 bg-gradient-to-b from-[#0a0a0a] to-black">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="mb-6 flex items-center gap-2">
                <span className="h-px w-6 bg-[#c9a96e]" />
                <p className="text-xs uppercase tracking-[0.35em] text-[#c9a96e] font-medium">
                  Featured Master Guide
                </p>
              </div>

              <div className="group relative grid gap-8 lg:grid-cols-12 items-center border border-white/15 bg-[#080808] p-6 md:p-10 transition-all duration-300 hover:border-[#c9a96e]/60">
                {/* Decorative corner borders */}
                <div className="absolute -top-1 -left-1 h-4 w-4 border-t-2 border-l-2 border-[#c9a96e]" />
                <div className="absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-[#c9a96e]" />

                {/* Image */}
                <div className="lg:col-span-6 relative overflow-hidden aspect-[16/10] md:aspect-[4/3] border border-white/10 bg-black">
                  <img
                    src={featuredPost.coverImage}
                    alt={featuredPost.title}
                    className="h-full w-full object-cover grayscale contrast-125 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute top-4 left-4 border border-white/30 bg-black/80 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-[#c9a96e]">
                    {featuredPost.category}
                  </span>
                </div>

                {/* Details */}
                <div className="lg:col-span-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-white/50 mb-4">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} className="text-[#c9a96e]" />
                        {featuredPost.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} className="text-[#c9a96e]" />
                        {featuredPost.readTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck size={13} className="text-emerald-400" />
                        Verified Guide
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-white group-hover:text-[#d8c58b] transition-colors leading-tight font-medium">
                      <Link to="/blog/$slug" params={{ slug: featuredPost.slug }}>
                        {featuredPost.title}
                      </Link>
                    </h2>

                    <p className="mt-4 text-sm md:text-base leading-relaxed text-white/65 font-sans">
                      {featuredPost.excerpt}
                    </p>

                    {/* Tags preview */}
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {featuredPost.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[0.65rem] text-white/60"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={featuredPost.author.avatar}
                        alt={featuredPost.author.name}
                        className="h-9 w-9 rounded-full object-cover border border-[#c9a96e]/40"
                      />
                      <div>
                        <p className="text-xs font-medium text-white">{featuredPost.author.name}</p>
                        <p className="text-[0.65rem] text-white/50">{featuredPost.author.role}</p>
                      </div>
                    </div>

                    <Link
                      to="/blog/$slug"
                      params={{ slug: featuredPost.slug }}
                      className="btn-gold !py-2.5 !px-5 text-xs inline-flex items-center gap-2 group-hover:bg-[#d8c58b]"
                    >
                      Read Full Guide <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ARTICLES LIST / GRID */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-[#c9a96e] mb-2">
                  Knowledge Base
                </p>
                <h3 className="font-display text-3xl md:text-4xl text-white font-medium">
                  {selectedCategory === "All Articles" ? "All Published Articles" : selectedCategory}
                </h3>
              </div>
              <p className="text-xs text-white/50">
                Showing {filteredPosts.length} article{filteredPosts.length === 1 ? "" : "s"}
              </p>
            </div>

            {filteredPosts.length === 0 ? (
              <div className="border border-white/10 bg-[#0a0a0a] p-12 text-center">
                <BookOpen size={36} className="mx-auto text-white/30 mb-4" />
                <h4 className="font-display text-2xl text-white">No articles found</h4>
                <p className="mt-2 text-sm text-white/50">
                  Try adjusting your search keywords or choosing a different category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All Articles");
                    setSearchQuery("");
                  }}
                  className="btn-gold mt-6 !py-2 !px-4 text-xs"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="group flex flex-col justify-between border border-white/15 bg-[#0a0a0a] transition-all duration-300 hover:border-[#c9a96e]/70 hover:-translate-y-1"
                  >
                    <div>
                      {/* Image */}
                      <Link
                        to="/blog/$slug"
                        params={{ slug: post.slug }}
                        className="relative block overflow-hidden aspect-[16/10] border-b border-white/10"
                      >
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="h-full w-full object-cover grayscale transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
                          loading="lazy"
                        />
                        <span className="absolute bottom-3 left-3 border border-white/30 bg-black/80 px-2.5 py-0.5 text-[0.6rem] uppercase tracking-widest text-[#c9a96e]">
                          {post.category}
                        </span>
                      </Link>

                      {/* Info */}
                      <div className="p-6">
                        <div className="flex items-center gap-3 text-[0.7rem] text-white/50 mb-3">
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={12} className="text-[#c9a96e]" />
                            {post.publishedAt}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock size={12} />
                            {post.readTime}
                          </span>
                        </div>

                        <h4 className="font-display text-xl leading-snug text-white group-hover:text-[#d8c58b] transition-colors font-medium">
                          <Link to="/blog/$slug" params={{ slug: post.slug }}>
                            {post.title}
                          </Link>
                        </h4>

                        <p className="mt-3 text-xs leading-relaxed text-white/60 line-clamp-3 font-sans">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Bottom strip */}
                    <div className="p-6 pt-0">
                      <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                        <span className="text-[0.7rem] text-white/50">By {post.author.name}</span>
                        <Link
                          to="/blog/$slug"
                          params={{ slug: post.slug }}
                          className="inline-flex items-center gap-1 text-xs text-[#c9a96e] uppercase tracking-wider hover:underline"
                        >
                          Read <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* FAST ACCESS GUIDES & TOPICS */}
        <section className="border-t border-white/10 bg-[#060606] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="border border-white/10 bg-black/50 p-6">
                <Building2 size={24} className="text-[#c9a96e] mb-4" />
                <h4 className="font-display text-xl text-white mb-2">5-Star Chennai Hotels</h4>
                <p className="text-xs text-white/60 leading-relaxed mb-4">
                  Discover outcall advice for The Park, The Leela Palace, Taj Coromandel, and Hyatt
                  Regency.
                </p>
                <Link
                  to="/$location"
                  params={{ location: "the-park-hotel-nearby-escorts" }}
                  className="text-xs uppercase tracking-wider text-[#c9a96e] inline-flex items-center gap-1 hover:underline"
                >
                  Explore Hotels <ArrowRight size={12} />
                </Link>
              </div>

              <div className="border border-white/10 bg-black/50 p-6">
                <MapPin size={24} className="text-[#c9a96e] mb-4" />
                <h4 className="font-display text-xl text-white mb-2">Key Chennai Locations</h4>
                <p className="text-xs text-white/60 leading-relaxed mb-4">
                  Fast 45-minute outcall to OMR, T Nagar, Adyar, Anna Nagar, Guindy, and ECR villas.
                </p>
                <Link
                  to="/$location"
                  params={{ location: "omr-russian-escorts" }}
                  className="text-xs uppercase tracking-wider text-[#c9a96e] inline-flex items-center gap-1 hover:underline"
                >
                  View Locations <ArrowRight size={12} />
                </Link>
              </div>

              <div className="border border-white/10 bg-black/50 p-6">
                <ShieldCheck size={24} className="text-[#c9a96e] mb-4" />
                <h4 className="font-display text-xl text-white mb-2">Discreet Direct Booking</h4>
                <p className="text-xs text-white/60 leading-relaxed mb-4">
                  100% verified authentic photos, direct cash payment upon arrival, and zero advance fees.
                </p>
                <WhatsAppLink
                  message="Hi, I would like to enquire about booking a companion"
                  className="text-xs uppercase tracking-wider text-[#c9a96e] inline-flex items-center gap-1 hover:underline"
                >
                  Chat on WhatsApp <ArrowRight size={12} />
                </WhatsAppLink>
              </div>
            </div>
          </div>
        </section>

        {/* READY TO BOOK STRIP */}
        <section className="border-t border-white/10 py-16 bg-black">
          <div className="mx-auto max-w-5xl px-6 md:px-10">
            <div className="relative border border-white/20 bg-gradient-to-r from-[#0d0d0d] to-[#141414] p-8 md:p-12 text-center">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#c9a96e]" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#c9a96e]" />
              <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e] mb-3">
                Immediate Concierge Booking
              </p>
              <h3 className="font-display text-3xl md:text-5xl text-white font-medium">
                Reserve an International Companion in Chennai
              </h3>
              <p className="mt-4 max-w-xl mx-auto text-sm text-white/65 leading-relaxed">
                Connect directly with our 24/7 desk via WhatsApp or Telegram. Share your location, preferred
                arrival time, and style of companionship.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <WhatsAppLink
                  message="Hi, I would like to reserve a companion tonight"
                  className="btn-gold !py-3 !px-8 text-xs inline-flex items-center gap-2"
                >
                  <MessageCircle size={15} /> WhatsApp (+91 73300 04111)
                </WhatsAppLink>
                <a
                  href="https://telegram.me/MrX1406"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-outline !py-3 !px-8 text-xs inline-flex items-center gap-2"
                >
                  <Send size={15} /> Telegram Chat
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <div id="contact">
        <SiteFooter />
      </div>
    </div>
  );
}
