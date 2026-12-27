import { createFileRoute, useParams, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle2,
  Building2,
  MapPin,
  AlertTriangle,
  Lightbulb,
  Share2,
  Bookmark,
  ChevronDown,
  MessageCircle,
  Send,
} from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { Footer as SiteFooter } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getBlogPostBySlug, getRelatedBlogPosts } from "@/constants/blog";
import { absoluteOgImage, buildPageHead } from "@/lib/openGraph";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, faqSchema } from "@/lib/schema";

export const Route = createFileRoute("/blog/$slug")({
  beforeLoad: ({ params }) => {
    if (!getBlogPostBySlug(params.slug)) {
      throw notFound();
    }
  },
  head: ({ params }) => {
    const post = getBlogPostBySlug(params.slug);
    if (!post) {
      return {
        meta: [
          { title: "Article Not Found | Foreign Escorts Blog" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }
    return buildPageHead({
      title: post.seoTitle,
      description: post.seoDescription,
      keywords: post.seoKeywords,
      path: `/blog/${post.slug}`,
      type: "article",
      image: absoluteOgImage(post.coverImage),
      imageAlt: post.title,
      publishedTime: post.publishedAt,
      articleSection: post.category,
    });
  },
  component: BlogPostDetailPage,
});

function BlogPostDetailPage() {
  const { slug } = useParams({ from: "/blog/$slug" });
  const post = getBlogPostBySlug(slug);
  const relatedPosts = getRelatedBlogPosts(slug);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!post) {
    throw notFound();
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#c9a96e] selection:text-black">
      <JsonLd
        data={[
          articleSchema({
            title: post.title,
            description: post.seoDescription,
            path: `/blog/${post.slug}`,
            image: absoluteOgImage(post.coverImage),
            datePublished: "2026-09-16",
          }),
          ...(post.faq?.length
            ? [faqSchema(post.faq.map((item) => ({ question: item.q, answer: item.a })))]
            : []),
        ]}
      />
      <SiteHeader
        variant="solid"
        activeLabel="Blog"
        showActions
        trailing={
          <Link to="/blog" className="text-xs uppercase tracking-wider text-[#c9a96e] hover:underline">
            All Articles
          </Link>
        }
      />

      {/* ARTICLE CONTENT */}
      <main className="pt-24 md:pt-32">
        {/* TOP HERO / BREADCRUMB */}
        <section className="border-b border-white/10 pb-12 md:pb-16">
          <div className="mx-auto max-w-4xl px-6 md:px-10">
            {/* Breadcrumb */}
            <div className="mb-6">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Journal & Guides", href: "/blog" },
                  { label: post.category, href: "/blog" },
                  { label: post.title, href: `/blog/${post.slug}` },
                ]}
              />
            </div>

            {/* Category & meta */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="border border-[#c9a96e] bg-[#c9a96e]/10 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-[#c9a96e] font-semibold">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-white/50">
                <Calendar size={13} className="text-[#c9a96e]" />
                {post.publishedAt}
              </span>
              <span className="text-white/30">•</span>
              <span className="inline-flex items-center gap-1 text-xs text-white/50">
                <Clock size={13} className="text-[#c9a96e]" />
                {post.readTime}
              </span>
            </div>

            {/* Main Title */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-medium leading-[1.12]">
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="mt-6 text-base md:text-xl text-white/75 leading-relaxed font-sans font-light border-l-2 border-[#c9a96e] pl-4">
              {post.excerpt}
            </p>

            {/* Author & Share bar */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="h-11 w-11 rounded-full object-cover border border-[#c9a96e]"
                />
                <div>
                  <p className="text-sm font-medium text-white">{post.author.name}</p>
                  <p className="text-xs text-white/50">{post.author.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleShare}
                  className="border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/80 hover:border-[#c9a96e] hover:text-[#c9a96e] transition-colors inline-flex items-center gap-1.5"
                >
                  <Share2 size={14} />
                  {copied ? "Link Copied!" : "Share Guide"}
                </button>
                <Link
                  to="/blog"
                  className="border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/80 hover:border-[#c9a96e] hover:text-[#c9a96e] transition-colors inline-flex items-center gap-1.5"
                >
                  <ArrowLeft size={14} /> Back
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* COVER IMAGE */}
        <section className="border-b border-white/10 bg-[#050505] py-8 md:py-12">
          <div className="mx-auto max-w-5xl px-6 md:px-10">
            <div className="relative overflow-hidden border border-white/15 bg-black">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-[320px] sm:h-[420px] md:h-[520px] object-cover object-center grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[0.65rem] uppercase tracking-widest text-white/70 bg-black/60 backdrop-blur-md px-4 py-2 border border-white/10">
                <span>Foreign Escorts VIP Editorial</span>
                <span>Verified Outcall Chennai</span>
              </div>
            </div>
          </div>
        </section>

        {/* ARTICLE BODY */}
        <article className="py-12 md:py-20">
          <div className="mx-auto max-w-4xl px-6 md:px-10">
            {/* KEY TAKEAWAYS BOX */}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="relative border border-[#c9a96e]/40 bg-[#0d0b07] p-6 md:p-8 mb-14">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#c9a96e]" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#c9a96e]" />
                <div className="flex items-center gap-2 mb-4">
                  <Bookmark size={16} className="text-[#c9a96e]" />
                  <h3 className="text-xs uppercase tracking-[0.35em] text-[#c9a96e] font-semibold">
                    Key Takeaways & Executive Summary
                  </h3>
                </div>
                <ul className="space-y-3">
                  {post.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-white/80 leading-relaxed font-sans">
                      <CheckCircle2 size={16} className="text-[#c9a96e] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* SECTIONS */}
            <div className="space-y-16">
              {post.sections.map((section, idx) => (
                <section key={section.heading} className="border-b border-white/10 pb-14 last:border-b-0">
                  <span className="font-mono text-xs text-[#c9a96e] tracking-widest block mb-2">
                    SECTION 0{idx + 1}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-white font-medium mb-3">
                    {section.heading}
                  </h2>
                  {section.subheading && (
                    <p className="text-sm uppercase tracking-wider text-white/50 mb-6 font-sans">
                      {section.subheading}
                    </p>
                  )}

                  {/* Paragraphs */}
                  <div className="space-y-4 text-base md:text-lg text-white/75 leading-relaxed font-sans font-light">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {/* Optional Image */}
                  {section.image && (
                    <div className="my-8 overflow-hidden border border-white/15 bg-black">
                      <img
                        src={section.image}
                        alt={section.heading}
                        className="w-full h-auto max-h-[460px] object-cover grayscale contrast-115"
                      />
                      {section.imageCaption && (
                        <p className="text-xs text-white/50 italic p-3 bg-[#0a0a0a] border-t border-white/10 text-center font-sans">
                          {section.imageCaption}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Callout Box */}
                  {section.callout && (
                    <div
                      className={`my-8 p-5 md:p-6 border ${
                        section.callout.type === "warning"
                          ? "border-amber-500/50 bg-amber-950/20 text-amber-200"
                          : "border-[#c9a96e]/40 bg-[#0e0c07] text-white/90"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2 font-medium text-xs uppercase tracking-wider">
                        {section.callout.type === "warning" ? (
                          <AlertTriangle size={15} className="text-amber-400" />
                        ) : (
                          <Lightbulb size={15} className="text-[#c9a96e]" />
                        )}
                        <span>{section.callout.title}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-white/75 font-sans">
                        {section.callout.text}
                      </p>
                    </div>
                  )}

                  {/* Hotel Highlights Grid */}
                  {section.hotelHighlights && (
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      {section.hotelHighlights.map((hotel) => (
                        <div
                          key={hotel.name}
                          className="border border-white/15 bg-[#0a0a0a] p-5 flex flex-col justify-between hover:border-[#c9a96e]/60 transition-colors"
                        >
                          <div>
                            <div className="flex items-center justify-between text-xs text-[#c9a96e] mb-2 font-sans">
                              <span className="inline-flex items-center gap-1">
                                <Building2 size={13} />
                                {hotel.area}
                              </span>
                              <span className="text-[0.65rem] border border-[#c9a96e]/30 px-2 py-0.5">
                                {hotel.tag}
                              </span>
                            </div>
                            <h4 className="font-display text-xl text-white font-medium mb-2">
                              {hotel.name}
                            </h4>
                            <p className="text-xs text-white/60 leading-relaxed font-sans">
                              {hotel.description}
                            </p>
                          </div>

                          <div className="mt-4 pt-4 border-t border-white/10">
                            <a
                              href={`/${hotel.slug}`}
                              className="text-xs uppercase tracking-wider text-[#c9a96e] inline-flex items-center gap-1 hover:underline"
                            >
                              Explore Hotel Outcall <ArrowRight size={12} />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Location Highlights Cards */}
                  {section.locationHighlights && (
                    <div className="mt-8 space-y-3">
                      {section.locationHighlights.map((loc) => (
                        <div
                          key={loc.area}
                          className="border border-white/10 bg-[#0a0a0a] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3">
                            <MapPin size={16} className="text-[#c9a96e] mt-1 shrink-0" />
                            <div>
                              <h4 className="font-sans text-sm font-semibold text-white">
                                {loc.area}
                              </h4>
                              <p className="text-xs text-white/60 mt-1">{loc.description}</p>
                            </div>
                          </div>
                          <div className="shrink-0 text-left sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-white/10">
                            <span className="text-[0.65rem] uppercase tracking-widest text-white/40 block">
                              Average Arrival
                            </span>
                            <span className="font-mono text-xs text-[#c9a96e] font-semibold">
                              {loc.speed}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* FREQUENTLY ASKED QUESTIONS */}
            {post.faq && post.faq.length > 0 && (
              <section className="mt-16 border-t border-white/10 pt-12">
                <div className="mb-8">
                  <p className="text-xs uppercase tracking-[0.35em] text-[#c9a96e] mb-2 font-medium">
                    Questions & Answers
                  </p>
                  <h3 className="font-display text-3xl text-white font-medium">
                    Frequently Asked Questions
                  </h3>
                </div>

                <div className="space-y-4">
                  {post.faq.map((item, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div
                        key={item.q}
                        className="border border-white/15 bg-[#0a0a0a] transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          className="w-full text-left p-5 flex items-center justify-between gap-4"
                        >
                          <span className="font-display text-lg text-white font-medium">
                            {item.q}
                          </span>
                          <ChevronDown
                            size={18}
                            className={`text-[#c9a96e] transition-transform duration-200 shrink-0 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <div
                          className={`px-5 pb-5 pt-0 border-t border-white/10 font-sans ${isOpen ? "" : "hidden"}`}
                        >
                          <p className="text-sm text-white/70 leading-relaxed pt-3">{item.a}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* ARTICLE TAGS */}
            <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center gap-2">
              <span className="text-xs text-white/40 uppercase tracking-wider mr-2">Tags:</span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-white/15 bg-white/[0.02] px-3 py-1 text-xs text-white/60 hover:text-white transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* AUTHOR BIO CARD */}
            <div className="mt-12 border border-white/15 bg-[#080808] p-6 md:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-20 w-20 rounded-full object-cover border-2 border-[#c9a96e]"
              />
              <div>
                <p className="text-xs uppercase tracking-widest text-[#c9a96e] mb-1">Written By</p>
                <h4 className="font-display text-2xl text-white font-medium">{post.author.name}</h4>
                <p className="text-xs text-white/50 mb-3">{post.author.role}</p>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  The VIP Editorial Desk curates confidential, verified insights into luxury
                  companionship, five-star hotel outcall coordination, and discreet lifestyle
                  experiences across Chennai, Bangalore, and Pune.
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* BOOKING ACTION STRIP */}
        <section className="border-t border-white/10 bg-[#080808] py-16">
          <div className="mx-auto max-w-4xl px-6 md:px-10">
            <div className="relative border border-[#c9a96e]/50 bg-black p-8 md:p-12 text-center">
              <div className="absolute -top-1 -left-1 w-5 h-5 border-t-2 border-l-2 border-[#c9a96e]" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 border-b-2 border-r-2 border-[#c9a96e]" />
              <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e] mb-2 font-medium">
                Reserve Tonight
              </p>
              <h3 className="font-display text-3xl md:text-5xl text-white font-medium">
                Book a Russian Companion in Chennai
              </h3>
              <p className="mt-4 max-w-xl mx-auto text-sm text-white/65 leading-relaxed">
                Connect directly with our 24/7 desk via WhatsApp or Telegram. Share your hotel room, preferred
                arrival time, and favorite Russian companion.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <WhatsAppLink
                  message="Hi, I would like to book a Russian companion in Chennai"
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

        {/* RELATED ARTICLES */}
        {relatedPosts.length > 0 && (
          <section className="border-t border-white/10 py-16 bg-black">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-[#c9a96e] mb-1">
                    Keep Reading
                  </p>
                  <h3 className="font-display text-3xl text-white font-medium">Related Guides</h3>
                </div>
                <Link to="/blog" className="text-xs uppercase tracking-wider text-[#c9a96e] hover:underline">
                  View All <ArrowRight size={13} className="inline ml-1" />
                </Link>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {relatedPosts.map((rPost) => (
                  <article
                    key={rPost.slug}
                    className="border border-white/15 bg-[#0a0a0a] p-5 flex flex-col justify-between hover:border-[#c9a96e] transition-colors"
                  >
                    <div>
                      <span className="text-[0.65rem] text-[#c9a96e] uppercase tracking-widest block mb-2">
                        {rPost.category}
                      </span>
                      <h4 className="font-display text-xl text-white hover:text-[#d8c58b] transition-colors font-medium">
                        <Link to="/blog/$slug" params={{ slug: rPost.slug }}>
                          {rPost.title}
                        </Link>
                      </h4>
                      <p className="mt-2 text-xs text-white/60 line-clamp-2">{rPost.excerpt}</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                      <span>{rPost.readTime}</span>
                      <Link
                        to="/blog/$slug"
                        params={{ slug: rPost.slug }}
                        className="text-[#c9a96e] inline-flex items-center gap-1 uppercase tracking-wider text-[0.7rem]"
                      >
                        Read <ArrowRight size={12} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <div id="contact">
        <SiteFooter />
      </div>
    </div>
  );
}
