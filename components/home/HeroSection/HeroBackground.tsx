"use client";

import { ISlide } from "@/types";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";

interface HeroBackgroundProps {
  slide: ISlide;
  index: number;
  direction: number;
  reduce: boolean | null;
}

const SLIDE_IMAGE_POSITION: Record<number, string> = {
  1: "object-[78%_center] lg:object-center",
  2: "object-[18%_center] lg:object-center",
};

/** Full-bleed animated slide photography with a 5% dark tint for text contrast. */
export default function HeroBackground({
  slide,
  index,
  direction,
  reduce,
}: HeroBackgroundProps) {
  const positionClass =
    SLIDE_IMAGE_POSITION[slide.id] ?? "object-[85%_center] lg:object-center";

  return (
    <>
      <AnimatePresence custom={direction}>
        <motion.div
          key={slide.id}
          className="absolute inset-0"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] },
            scale: { duration: 2.2, ease: "easeOut" },
          }}
        >
          <Image
            src={slide.bg}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover ${positionClass}`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Ultra-subtle 5% dark tint so photography stays bright while helping white text stand out */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#001726]/5"
        aria-hidden="true"
      />
    </>
  );
}
