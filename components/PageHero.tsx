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
    <section className="relative isolate flex min-h-[460px] items-end overflow-hidden bg-navy text-white min-[601px]:min-h-[540px]">
      {/* Background image, full-bleed (outside Container) */}
      <motion.div
        className="absolute inset-0 -z-10"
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
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#001726]/20 via-transparent to-transparent"
      />

      <Container className="relative z-10 pb-[45px] pt-[120px] min-[601px]:pb-[65px] min-[601px]:pt-[140px]">
        <div className="max-w-[600px] rounded-2xl border border-white/15 bg-navy/10 p-6 shadow-sm backdrop-blur-sm sm:p-8">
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