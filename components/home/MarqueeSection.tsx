"use client";

import { motion, useReducedMotion } from "motion/react";

const MARQUEE_ITEMS = [
  "NUMBER 1 WATERPROOFING BRAND SINCE 2009",
  "It's business to protect your structure",
  "Protecting structure, Extending life",
  "Shielding structure, Securing Future",
];

const MARQUEE_COLORS = [
  "text-paint-purple",
  "text-paint-sky",
  "text-paint-cyan",
  "text-paint-green",
  "text-paint-orange",
  "text-paint-slate",
];

function StarburstIcon({ className = "size-4 text-ink/50 fill-current shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <polygon points="12,2 13.8,5.2 17,3.3 16.9,7.1 20.7,7 18.8,10.2 22,12 18.8,13.8 20.7,17 16.9,17 17,20.7 13.8,18.8 12,22 10.2,18.8 7,20.7 7.1,17 3.3,17 5.2,13.8 2,12 5.2,10.2 3.3,7 7.1,7.1 7,3.3 10.2,5.2" />
    </svg>
  );
}

export default function MarqueeSection() {
  const shouldReduceMotion = useReducedMotion();
  const sequence = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Brand Announcement"
      className="relative z-10 w-full overflow-hidden border-y border-line bg-mist py-2.5 sm:py-3 select-none"
    >
      {/* Accessible screen-reader text */}
      <span className="sr-only">{MARQUEE_ITEMS.join(" — ")}</span>

      <div className="flex w-max" aria-hidden="true">
          <motion.div
            className="flex shrink-0 items-center"
            animate={
              shouldReduceMotion
                ? undefined
                : { x: ["0%", "-50%"] }
            }
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 45,
                ease: "linear",
              },
            }}
          >
            {[0, 1].map((seqIdx) => (
              <div key={seqIdx} className="flex shrink-0 items-center">
                {sequence.map((text, idx) => {
                  const textColor = MARQUEE_COLORS[idx % MARQUEE_COLORS.length];
                  const iconColor =
                    MARQUEE_COLORS[(idx + 1) % MARQUEE_COLORS.length];
                  return (
                    <div key={`seq${seqIdx}-${idx}`} className="flex shrink-0 items-center">
                      <span
                        className={`shrink-0 text-xs sm:text-[13px] md:text-sm font-extrabold uppercase tracking-[0.14em] whitespace-nowrap ${textColor}`}
                      >
                        {text}
                      </span>
                      <StarburstIcon
                        className={`mx-6 sm:mx-8 size-3.5 sm:size-4 fill-current shrink-0 ${iconColor}`}
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>
    </section>
  );
}
