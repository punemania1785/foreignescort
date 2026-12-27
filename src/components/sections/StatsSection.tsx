import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STATS } from "@/constants/homepage";
import { fadeUp } from "@/lib/section-motion";

function Counter({ value }: { value: string }) {
  const numericMatch = value.match(/\d+/);
  const numericVal = numericMatch ? parseInt(numericMatch[0], 10) : 0;
  const suffix = value.replace(/\d+/, "");
  const prefix = value.split(/\d+/)[0] || "";

  const [count, setCount] = useState(numericVal);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let startTime: number | null = null;
          const duration = 1800;

          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setCount(Math.floor(eased * numericVal));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(numericVal);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) observer.observe(elementRef.current);

    return () => observer.disconnect();
  }, [numericVal, hasAnimated]);

  if (value === "24/7") {
    return (
      <span ref={elementRef}>
        <span className="font-display italic text-5xl sm:text-6xl text-white">
          {count}
        </span>
        <span className="font-display italic text-3xl sm:text-4xl text-white/80">
          /7
        </span>
      </span>
    );
  }

  return (
    <span ref={elementRef}>
      {prefix}
      <span className="font-display italic text-5xl sm:text-6xl text-white">
        {count}
      </span>
      {suffix && (
        <span className="font-display italic text-3xl sm:text-4xl text-white/80 ml-1">
          {suffix}
        </span>
      )}
    </span>
  );
}

export function StatsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % STATS.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const next = () => {
    setCurrent((prev) => (prev + 1) % STATS.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + STATS.length) % STATS.length);
  };

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[220px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6">

        {/* ================= DESKTOP ================= */}

        <div className="hidden md:grid md:grid-cols-3 gap-12">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: index * 0.15 }}
              className="text-center"
            >
              <div className="mb-3">
                <Counter value={stat.value} />
              </div>

              <p className="uppercase tracking-[0.35em] text-xs text-white/55">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ================= MOBILE ================= */}

        <div className="md:hidden relative flex items-center justify-center min-h-[140px]">

          <button
            onClick={prev}
            className="absolute left-0 z-10 p-2 rounded-full hover:bg-white/5 transition"
          >
            <ChevronLeft
              size={28}
              className="text-white"
            />
          </button>

          <AnimatePresence mode="wait">

            <motion.div
              key={current}
              initial={{
                opacity: 0,
                x: 60
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -60
              }}
              transition={{
                duration: 0.45
              }}
              className="text-center"
            >
              <div className="mb-3">
                <Counter value={STATS[current].value} />
              </div>

              <p className="uppercase tracking-[0.35em] text-xs text-white/55">
                {STATS[current].label}
              </p>
            </motion.div>

          </AnimatePresence>

          <button
            onClick={next}
            className="absolute right-0 z-10 p-2 rounded-full hover:bg-white/5 transition"
          >
            <ChevronRight
              size={28}
              className="text-white"
            />
          </button>

        </div>

      </div>
    </section>
  );
}