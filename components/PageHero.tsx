"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { ReactNode } from "react";
import { EASE } from "./animations/variants";
import Container from "./Container";

export default function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  image: string;
  imageAlt?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-navy text-white md:flex md:min-h-[540px] md:items-end">
      {/* Mobile: full-width uncropped banner image above text */}
      <div className="relative w-full md:hidden">
        <Image
          src={image}
          alt={imageAlt || (typeof title === "string" ? title : eyebrow)}
          width={1920}
          height={640}
          priority
          sizes="100vw"
          className="block h-auto w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-navy to-transparent"
        />
      </div>

      {/* Desktop: full-bleed background image */}
      <motion.div
        className="absolute inset-0 -z-10 hidden md:block"
        initial={reduce ? undefined : { scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <Image
          src={image}
          alt={imageAlt || (typeof title === "string" ? title : eyebrow)}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Minimal bottom fade where text sits so the rest of the banner stays bright */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-gradient-to-t from-[#001726]/20 via-transparent to-transparent md:block"
      />

      <Container className="relative z-10 py-6 md:pb-[65px] md:pt-[140px]">
        <div className="max-w-[600px] rounded-2xl border border-white/15 bg-navy/10 p-5 shadow-sm backdrop-blur-sm sm:p-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE, delay: 0.1 }}
          >
            <div className="mb-[22px] flex items-center gap-[10px] text-[11px] font-extrabold uppercase tracking-[0.15em] text-paste">
              {eyebrow}
            </div>
          </motion.div>

          <motion.h1
            className="mb-[19px] text-[clamp(28px,3.6vw,46px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-white"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE, delay: 0.2 }}
          >
            {title}
          </motion.h1>

          <motion.p
            className="max-w-[540px] text-[16px] leading-[1.7] text-white/90"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE, delay: 0.35 }}
          >
            {text}
          </motion.p>
        </div>
      </Container>
    </section>
  );
}