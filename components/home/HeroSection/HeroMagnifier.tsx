"use client";

import { ISlideMagnifier } from "@/types";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";

interface HeroMagnifierProps {
  slideId: number;
  magnifier: ISlideMagnifier;
  isTextRight: boolean;
}

const SLIDE_OFFSET_CLASS: Record<number, string> = {
  1: "2xl:translate-x-24 -translate-y-4",
  3: "2xl:translate-x-20 translate-y-[19px]",
};

function MagnifierTargetDot() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
      className="relative z-30 flex items-center justify-center shrink-0"
    >
      <div className="pointer-events-none absolute size-[52px] rounded-full border border-white/25 bg-transparent shadow-[0_0_16px_rgba(255,255,255,0.25)]" />

      <div className="relative flex size-9 items-center justify-center rounded-full border border-white/70 bg-transparent shadow-[0_0_22px_rgba(255,255,255,0.55)]">
        <span className="absolute h-full w-[1.5px] bg-white/70" />
        <span className="absolute w-full h-[1.5px] bg-white/70" />
        <span className="relative size-2 rounded-full bg-white shadow-[0_0_8px_#ffffff]" />
        <span className="absolute size-full animate-ping rounded-full border border-white opacity-45" />
      </div>
    </motion.div>
  );
}

function MagnifierBeam({ isRtl }: { isRtl: boolean }) {
  const fillId = isRtl ? "beamGradientRTL" : "beamGradientLTR";
  const edgeId = isRtl ? "beamEdgeRTL" : "beamEdgeLTR";
  const x1 = isRtl ? "100%" : "0%";
  const x2 = isRtl ? "0%" : "100%";
  const apexX = isRtl ? 240 : 0;
  const wideX = isRtl ? 0 : 240;

  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      exit={{ scaleX: 0, opacity: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: isRtl ? "right center" : "left center" }}
      className={`relative z-10 pointer-events-none shrink-0 ${
        isRtl ? "-mr-2 -ml-3" : "-ml-2 -mr-3"
      }`}
    >
      <svg
        className="h-[190px] sm:h-[210px] lg:h-[210px] xl:h-[230px] 2xl:h-[280px] w-24 sm:w-28 md:w-32 lg:w-28 xl:w-36 2xl:w-56 overflow-visible"
        viewBox="0 0 240 240"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id={fillId} x1={x1} y1="50%" x2={x2} y2="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="30%" stopColor="#ffffff" stopOpacity="0.24" />
            <stop offset="70%" stopColor="#ffffff" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={edgeId} x1={x1} y1="50%" x2={x2} y2="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <polygon
          points={`${apexX},120 ${wideX},20 ${wideX},220`}
          fill={`url(#${fillId})`}
        />
        <line
          x1={apexX}
          y1="120"
          x2={wideX}
          y2="20"
          stroke={`url(#${edgeId})`}
          strokeWidth="1.5"
        />
        <line
          x1={apexX}
          y1="120"
          x2={wideX}
          y2="220"
          stroke={`url(#${edgeId})`}
          strokeWidth="1.5"
        />
      </svg>
    </motion.div>
  );
}

function MagnifierLens({
  magnifier,
  isRtl,
}: {
  magnifier: ISlideMagnifier;
  isRtl: boolean;
}) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, x: isRtl ? 180 : -180 }}
      animate={{ scale: 1, opacity: 1, x: 0 }}
      exit={{ scale: 0, opacity: 0, x: isRtl ? 100 : -100 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="group/lens relative z-20 shrink-0"
    >
      <div className="relative size-[250px] sm:size-[270px] md:size-[290px] lg:size-[260px] xl:size-[295px] 2xl:size-[360px] overflow-hidden rounded-full border-[6px] 2xl:border-[7px] border-white/80 bg-navy shadow-[0_20px_50px_rgba(0,0,0,0.35),0_0_40px_rgba(255,255,255,0.45)] backdrop-blur-xl transition-all duration-500 group-hover/lens:border-white group-hover/lens:shadow-[0_24px_60px_rgba(0,0,0,0.4),0_0_55px_rgba(255,255,255,0.65)]">
        {/* Magnified Surface Texture */}
        <Image
          src={magnifier.zoomImage}
          alt={magnifier.title}
          fill
          sizes="(max-width: 640px) 250px, (max-width: 1024px) 330px, 360px"
          priority
          className="object-cover transition-transform duration-700 ease-out group-hover/lens:scale-110"
        />

        {/* Lighting and Sheen */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-full shadow-inner ring-1 ring-inset ring-white/25"
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
}

/** Desktop surface magnifier assembly (target dot + light beam + circular surface lens). */
export default function HeroMagnifier({
  slideId,
  magnifier,
  isTextRight,
}: HeroMagnifierProps) {
  const isBeamRtl = magnifier.beamDirection === "right-to-left";
  const offsetClass = SLIDE_OFFSET_CLASS[slideId] ?? "";

  return (
    <div
      className={`hidden lg:col-span-6 lg:flex lg:items-center xl:col-span-6 ${
        isTextRight ? "lg:order-1 justify-start" : "lg:order-2 justify-end"
      }`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slideId}
          className={`relative flex items-center ${offsetClass}`}
        >
          {isBeamRtl ? (
            <>
              <MagnifierLens magnifier={magnifier} isRtl />
              <MagnifierBeam isRtl />
              <MagnifierTargetDot />
            </>
          ) : (
            <>
              <MagnifierTargetDot />
              <MagnifierBeam isRtl={false} />
              <MagnifierLens magnifier={magnifier} isRtl={false} />
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
