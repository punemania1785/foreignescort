import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { fadeUp } from "@/lib/section-motion";
import { MODELS, MODELS_CAROUSEL } from "@/constants/homepage";

type Model = (typeof MODELS)[number];
type CardVariant = "ticket" | "polaroid" | "orbit" | "passport" | "film" | "glass";

const VARIANTS: CardVariant[] = ["ticket", "polaroid", "orbit", "passport", "film", "glass"];

function ModelCarouselCard({ model, variant }: { model: Model; variant: CardVariant }) {
  const bookLink = (
    <a
      href="#contact"
      className="text-[0.6rem] uppercase tracking-[0.2em] text-gold hover:text-gold-soft transition-colors"
    >
      Book →
    </a>
  );

  if (variant === "ticket") {
    return (
      <a
        href="#contact"
        className="group flex items-center gap-4 h-[148px] w-full px-4 border border-dashed border-gold/50 bg-background hover:border-gold hover:bg-surface transition-all"
      >
        <div className="relative w-[72px] h-[88px] shrink-0 overflow-hidden border border-gold/30">
          <img src={model.image} alt={model.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[0.55rem] uppercase tracking-[0.3em] text-gold mb-1">Boarding Pass</p>
          <h3 className="text-xl text-offwhite truncate">{model.name}</h3>
          <p className="text-xs text-offwhite/60 mb-2">{model.flag} {model.nationality}</p>
          <div className="flex items-center gap-2">
            <span className="badge-gold text-[0.55rem]">{model.price}</span>
            <span className="badge-gold text-[0.55rem]">{model.tags[0]}</span>
          </div>
        </div>
      </a>
    );
  }

  if (variant === "polaroid") {
    return (
      <a href="#contact" className="group block w-full bg-black border border-white/30 p-3 pb-5 hover:-translate-y-1 transition-transform duration-500 shadow-lg">
        <div className="aspect-[4/5] overflow-hidden mb-3">
          <img src={model.image} alt={model.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        </div>
        <div className="text-center px-1">
          <h3 className="font-display italic text-lg text-white">{model.name}</h3>
          <p className="text-[0.65rem] text-white/60 mt-0.5">{model.nationality}</p>
          <p className="font-display italic text-sm text-white/75 mt-1">{model.price}</p>
        </div>
      </a>
    );
  }

  if (variant === "orbit") {
    return (
      <a
        href="#contact"
        className="group flex flex-col items-center justify-center h-[220px] w-full border border-[color:var(--border)] bg-surface hover:border-gold transition-colors relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-gold/30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full border border-gold/15" />
        </div>
        <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-gold mb-4 group-hover:scale-105 transition-transform">
          <img src={model.image} alt={model.name} className="w-full h-full object-cover" />
        </div>
        <h3 className="text-xl text-gold">{model.name}</h3>
        <p className="text-xs text-offwhite/60 mt-1">{model.flag} {model.nationality}</p>
        <p className="font-display italic text-sm text-gradient-gold mt-2">{model.price}</p>
        <div className="mt-2">{bookLink}</div>
      </a>
    );
  }

  if (variant === "passport") {
    return (
      <a
        href="#contact"
        className="group block w-full h-[200px] border-2 border-white/30 bg-black p-4 relative overflow-hidden hover:border-white transition-colors"
      >
        <div className="absolute top-3 right-3 w-12 h-12 rounded-full border border-white/40 flex items-center justify-center rotate-12 opacity-40">
          <span className="text-[0.4rem] uppercase text-white font-mono">OK</span>
        </div>
        <p className="text-[0.55rem] uppercase tracking-[0.35em] text-white/60 font-mono mb-3">Identity</p>
        <div className="flex gap-3">
          <div className="w-16 h-20 shrink-0 overflow-hidden border border-white/40">
            <img src={model.image} alt={model.name} className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0 pt-1">
            <h3 className="font-display italic text-xl text-white">{model.name}</h3>
            <p className="text-xs text-white/60 mt-1">{model.nationality}</p>
            <p className="font-display italic text-sm text-white/80 mt-2">{model.price}</p>
            <p className="text-[0.6rem] text-white/60 mt-2 uppercase tracking-wider">{model.tags[0]} · {model.tags[1]}</p>
          </div>
        </div>
      </a>
    );
  }

  if (variant === "film") {
    return (
      <a href="#contact" className="group block w-full relative">
        <div className="absolute left-0 top-0 bottom-0 w-3 bg-background z-10 flex flex-col justify-around py-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-1.5 h-2 bg-gold/30 mx-auto rounded-sm" />
          ))}
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-3 bg-background z-10 flex flex-col justify-around py-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-1.5 h-2 bg-gold/30 mx-auto rounded-sm" />
          ))}
        </div>
        <div className="mx-3 overflow-hidden border-y-2 border-gold/40">
          <div className="aspect-[16/10] overflow-hidden">
            <img src={model.image} alt={model.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
          </div>
          <div className="bg-surface px-3 py-2 flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gold">{model.name}</h3>
              <p className="text-[0.6rem] text-offwhite/50">{model.nationality} · {model.price}</p>
            </div>
            <span className="text-lg">{model.flag}</span>
          </div>
        </div>
      </a>
    );
  }

  // glass
  return (
    <a
      href="#contact"
      className="group block w-full h-[240px] relative overflow-hidden border border-[color:var(--border)] hover:border-gold transition-colors"
    >
      <img src={model.image} alt={model.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 backdrop-blur-md bg-background/40 border-t border-gold/20">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h3 className="text-lg text-offwhite">{model.name}</h3>
            <p className="text-[0.65rem] text-offwhite/60">{model.flag} {model.nationality}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="badge-gold text-[0.5rem]">{model.price}</span>
            {bookLink}
          </div>
        </div>
      </div>
    </a>
  );
}

export function ModelsCarouselSection() {
  return (
    <section className="py-24 md:py-32 bg-surface/30 border-y border-[color:var(--border)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow={MODELS_CAROUSEL.eyebrow} title={MODELS_CAROUSEL.title} />
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center text-offwhite/70 max-w-xl mx-auto -mt-10 mb-12 text-sm leading-relaxed"
        >
          {MODELS_CAROUSEL.subtitle}
        </motion.p>

        <div className="relative px-12 md:px-14">
          <Carousel
            opts={{ align: "start", loop: true, dragFree: true }}
            className="w-full"
          >
            <CarouselContent className="-ml-3 md:-ml-4">
              {MODELS.map((model, i) => (
                <CarouselItem
                  key={model.name}
                  className="pl-3 md:pl-4 basis-[72%] sm:basis-[48%] md:basis-[38%] lg:basis-[30%] xl:basis-[24%]"
                >
                  <ModelCarouselCard model={model} variant={VARIANTS[i % VARIANTS.length]} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 h-10 w-10 border-gold/40 bg-background text-gold hover:bg-surface hover:text-gold-soft disabled:opacity-30" />
            <CarouselNext className="right-0 h-10 w-10 border-gold/40 bg-background text-gold hover:bg-surface hover:text-gold-soft disabled:opacity-30" />
          </Carousel>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="flex items-center justify-center gap-6 mt-10"
        >
          <span className="hidden md:flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-offwhite/40">
            <ArrowLeft size={14} /> Drag or swipe
          </span>
          <a href="#portfolio" className="text-xs uppercase tracking-[0.3em] text-gold border-b border-gold/40 pb-1 hover:border-gold transition-colors">
            View Full Gallery
          </a>
          <span className="hidden md:flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-offwhite/40">
            Drag or swipe <ArrowRight size={14} />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
