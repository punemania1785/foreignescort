import { WhatsAppLink } from "@/components/WhatsAppLink";
import { motion } from "framer-motion";
import escortImg from "@/assets/hero-mobile.png";
import { fadeUp, fadeIn } from "@/lib/section-motion";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";

const BENEFITS = [
  "Be quickly found by the best clients.",
  "Be on a qualitative, luxury portal.",
  "Global reach & multi-city exposure.",
  "Manage your profile & schedule on your own.",
  "Enjoy a great : Price versus Value.",
  "Ladies, be where your targeted customers are!",
];

export function EscortBenefitsSection() {
  return (
    <section id="escort-benefits" className="relative bg-black py-20 md:py-28 overflow-hidden text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* Left Column: Model Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeIn}
            className="lg:col-span-6 relative flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-lg lg:max-w-none overflow-hidden rounded-sm border border-white/10 shadow-2xl">
              <img
                src={escortImg}
                alt="Elite Foreign Escorts Model"
                loading="lazy"
                className="w-full h-[450px] sm:h-[520px] md:h-[580px] object-cover object-center select-none"
              />
              {/* Seamless blending gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Title */}
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#d8c58b] tracking-tight font-medium mb-6">
              Escort Benefits
            </h2>

            {/* Intro text */}
            <SeoKeywordParagraph
              className="font-sans text-sm sm:text-base text-white/80 leading-relaxed mb-8 max-w-xl font-normal"
              text="Foreign Escorts is a sophisticated and prominent Independent Escort Directory created for verified independent escorts and private companions. Here are the main reasons why a private escort like you should advertise on Foreign Escorts:"
              keyword={HOMEPAGE_SECTION_SEO_KEYWORD.escortBenefits}
            />

            {/* Benefits Checklist */}
            <ul className="space-y-4 mb-10">
              {BENEFITS.map((item, index) => (
                <li key={index} className="flex items-center gap-3.5 group">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full border border-white/60 text-white shrink-0 transition-colors group-hover:border-[#d8c58b] group-hover:text-[#d8c58b]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3 h-3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-sm sm:text-base text-white/90 font-medium tracking-wide">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Register CTA Button */}
            <div>
              <WhatsAppLink
                message="Hi, I am an independent escort and would like to register on Foreign Escorts."
                className="inline-block px-10 py-3.5 border border-white/70 text-white uppercase text-xs sm:text-sm font-semibold tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black hover:border-white focus:outline-none"
              >
                REGISTER
              </WhatsAppLink>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
