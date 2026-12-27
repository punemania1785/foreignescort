import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { PageCategoriesSection } from "@/components/sections/PageCategoriesSection";
import { PageLocationsSection } from "@/components/sections/PageLocationsSection";
import { FOOTER } from "@/constants/homepage";
import {
  WHY_CHOOSE_COMPANIONS,
  WHY_CHOOSE_DIFFERENCE,
  WHY_CHOOSE_DISCRETION,
  WHY_CHOOSE_EXPERIENCE,
  WHY_CHOOSE_HERO,
  WHY_CHOOSE_PAGE_META,
  WHY_CHOOSE_TRANSPARENCY,
  type WhyChooseSection,
} from "@/constants/whyChoosePage";
import { fadeUp } from "@/lib/section-motion";
import { buildPageHead } from "@/lib/openGraph";
import { WHY_CHOOSE_PAGE_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";

export const Route = createFileRoute("/why-choose-us")({
  head: () =>
    buildPageHead({
      title: WHY_CHOOSE_PAGE_META.title,
      description: WHY_CHOOSE_PAGE_META.description,
      keywords: WHY_CHOOSE_PAGE_META.keywords,
      path: "/why-choose-us",
    }),
  component: WhyChooseUsPage,
});

const focus =
  "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a96e]";

function RichParagraph({ text, className = "" }: { text: string; className?: string }) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return (
    <p className={className}>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-semibold text-white">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </p>
  );
}

function WhyChooseEditorialSection({
  section,
  reverse = false,
  tone = "dark",
}: {
  section: WhyChooseSection;
  reverse?: boolean;
  tone?: "dark" | "elevated";
}) {
  const reveal = {
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: { once: true, margin: "-40px" },
    variants: fadeUp,
  };

  const bg = tone === "elevated" ? "bg-[#0a0a0a]" : "bg-black";

  return (
    <section className={`border-b border-white/10 ${bg}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-16">
        {section.image ? (
          <motion.div {...reveal} className={reverse ? "lg:order-2" : "lg:order-1"}>
            <div className="relative">
              <div className="absolute -inset-3 border border-[#c9a96e]/25" aria-hidden />
              <img
                src={section.image}
                alt={section.title}
                className="relative aspect-[4/5] w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </motion.div>
        ) : null}

        <motion.div
          {...reveal}
          className={
            section.image ? (reverse ? "lg:order-1" : "lg:order-2") : "lg:col-span-2 lg:mx-auto lg:max-w-3xl"
          }
        >
          <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e]">{section.eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl leading-tight text-white md:text-4xl lg:text-[2.65rem]">
            {section.title}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-white/70">
            {section.paragraphs.map((paragraph) => (
              <RichParagraph key={paragraph.slice(0, 48)} text={paragraph} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WhyChooseUsPage() {
  const reveal = {
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: { once: true, margin: "-40px" },
    variants: fadeUp,
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white selection:bg-[#c9a96e] selection:text-black">
      <SiteHeader tone="beige" variant="solid" activeLabel="Why Us" showActions />

      <main>
        <section className="relative overflow-hidden border-b border-white/10 bg-[#f3eee6] text-[#1c1915]">
          <div className="relative mx-auto max-w-3xl px-6 pb-20 pt-28 text-center md:px-10 md:pb-28 md:pt-36">
            <nav
              aria-label="Breadcrumb"
              className="text-xs uppercase tracking-[0.28em] text-[#6b4f2a]"
            >
              <a href="/" className={`${focus} hover:text-[#1c1915]`}>
                Home
              </a>
              <span className="mx-2 text-[#1c1915]/35" aria-hidden>
                /
              </span>
              <span>Why choose us</span>
            </nav>
            <p className="mt-8 text-xs uppercase tracking-[0.42em] text-[#6b4f2a]">{WHY_CHOOSE_HERO.eyebrow}</p>
            <h1 className="mt-4 font-display text-5xl leading-[0.95] text-[#1c1915] md:text-6xl lg:text-7xl">
              {WHY_CHOOSE_HERO.title}
            </h1>
            <SeoKeywordParagraph
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#3d342b] md:text-lg"
              text={WHY_CHOOSE_HERO.intro}
              keyword={WHY_CHOOSE_PAGE_SEO_KEYWORD}
            />
            <a
              href={FOOTER.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex items-center gap-2 bg-[#1c1915] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#f3eee6] transition-colors hover:bg-[#2a241c] ${focus}`}
            >
              <MessageCircle size={16} aria-hidden="true" />
              Speak with the desk
            </a>
          </div>
        </section>

        <WhyChooseEditorialSection section={WHY_CHOOSE_DIFFERENCE} reverse={false} tone="dark" />
        <WhyChooseEditorialSection section={WHY_CHOOSE_COMPANIONS} reverse tone="elevated" />
        <WhyChooseEditorialSection section={WHY_CHOOSE_DISCRETION} reverse={false} tone="dark" />
        <WhyChooseEditorialSection section={WHY_CHOOSE_TRANSPARENCY} reverse tone="elevated" />

        <section className="border-b border-white/10 bg-black py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <motion.div {...reveal} className="mx-auto max-w-2xl text-center">
              <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e]">{WHY_CHOOSE_EXPERIENCE.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">{WHY_CHOOSE_EXPERIENCE.title}</h2>
            </motion.div>
            <ul className="mt-14 grid gap-6 md:grid-cols-3">
              {WHY_CHOOSE_EXPERIENCE.steps.map((step, index) => (
                <motion.li
                  key={step.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.08 }}
                  className="border border-white/10 border-l-[#c9a96e] bg-[#0d0d0d] p-6 md:p-8"
                >
                  <span className="font-display text-3xl text-[#c9a96e]/80">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-2xl text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 md:text-base">{step.body}</p>
                </motion.li>
              ))}
            </ul>
            <motion.p
              {...reveal}
              className="mx-auto mt-12 max-w-3xl text-center text-base leading-relaxed text-white/70 md:text-lg"
            >
              {WHY_CHOOSE_EXPERIENCE.closing}
            </motion.p>
            <div className="mt-10 text-center">
              <a
                href={FOOTER.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-gold inline-flex items-center gap-2 ${focus}`}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Speak with the desk
              </a>
            </div>
          </div>
        </section>

        <PageCategoriesSection />
        <PageLocationsSection />
      </main>

      <Footer />
    </div>
  );
}
