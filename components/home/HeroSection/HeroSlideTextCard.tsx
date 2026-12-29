"use client";

import { Button, type ButtonColor } from "@/components/Button";
import { EASE } from "@/components/animations/variants";
import { ISlide } from "@/types";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";

const HERO_SLIDE_THEMES: { color: ButtonColor; highlightClass: string }[] = [
  { color: "green", highlightClass: "text-paint-green" },
  { color: "sky", highlightClass: "text-paint-sky" },
  { color: "cyan", highlightClass: "text-paint-cyan" },
  { color: "purple", highlightClass: "text-paint-purple" },
  { color: "slate", highlightClass: "text-paint-slate" },
];

interface HeroSlideTextCardProps {
  slide: ISlide;
  slideIndex: number;
  isTextRight: boolean;
  reduce: boolean | null;
}

function renderHeadingLine(line: string, highlightClass: string) {
  return line.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.length > 2 && part.startsWith("*") && part.endsWith("*") ? (
      <span key={i} className={highlightClass}>
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  );
}

/** Frosted glass text column for the active hero slide. */
export default function HeroSlideTextCard({
  slide,
  slideIndex,
  isTextRight,
  reduce,
}: HeroSlideTextCardProps) {
  const headingLines = slide.heading.split("\n");
  const slideTheme =
    HERO_SLIDE_THEMES[slideIndex % HERO_SLIDE_THEMES.length];

  return (
    <div
      className={`transition-all duration-500 lg:col-span-6 xl:col-span-6 ${
        isTextRight
          ? "lg:order-2 flex justify-start lg:justify-end"
          : "lg:order-1 flex justify-start"
      }`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, x: isTextRight ? 24 : -24 }
          }
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: isTextRight ? -24 : 24 }}
          transition={{ duration: 0.45, ease: EASE }}
          className={`w-full max-w-[640px] text-left rounded-2xl border border-white/15 bg-navy/10 p-5 sm:p-6 lg:p-6 xl:p-7 2xl:p-10 shadow-md backdrop-blur-sm ${
            isTextRight ? "lg:ml-auto" : "lg:mr-auto"
          }`}
        >
          {/* Eyebrow Label (Hidden on mobile) */}
          <div className="hidden sm:flex mb-2 sm:mb-[20px] items-center gap-[10px] text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.14em] text-white">
            {slide.eyebrow}
          </div>

          {/* Heading */}
          <h1 className="mb-2.5 sm:mb-4 2xl:mb-5 text-[clamp(26px,5.2vw,46px)] 2xl:text-[58px] font-extrabold leading-[1.14] sm:leading-[1.06] tracking-[-0.03em] text-white">
            {headingLines.map((line, i) => (
              <span key={i}>
                {renderHeadingLine(line, slideTheme.highlightClass)}
                {i < headingLines.length - 1 && <br />}
              </span>
            ))}
          </h1>

          {/* Subtitle / Description */}
          <p className="mb-4 sm:mb-5 xl:mb-6 2xl:mb-[30px] max-w-[540px] text-[13px] sm:text-[15px] 2xl:text-[16px] leading-[1.6] text-white/95 line-clamp-2 sm:line-clamp-none [text-shadow:0_1px_6px_rgba(0,0,0,0.75)]">
            {slide.text}
          </p>

          {/* CTA Actions */}
          <div className="flex items-center gap-5">
            <Button
              href={slide.href}
              color={slideTheme.color}
              className="max-[600px]:min-h-10 max-[600px]:px-5 max-[600px]:text-[13px] shadow-lg"
            >
              {slide.cta}
            </Button>

            <Link
              className="hidden sm:inline-flex items-center gap-[7px] text-[13px] font-extrabold text-white transition-[gap,color] duration-200 hover:gap-[11px] hover:text-paste [text-shadow:0_1px_6px_rgba(0,0,0,0.75)]"
              href={slide.secondaryCta?.href || "/services"}
            >
              {slide.secondaryCta?.text || "Explore our services"}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
