"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { PhotoFx } from "@/components/PhotoFx";
import { Check, Layers, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { AnimatedCounter } from "../animations/animated-counter";
import { StaggerContainer, StaggerItem } from "../animations/reveal";
import { Button } from "../Button";
import Container from "../Container";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";

const aboutImages = {
  hero: {
    src: "/images/home/about/about-us-home.png",
    alt: "Enviro Shield rooftop waterproofing protective dome",
  },
  application: {
    src: "/images/home/about/about-us-home-2.png",
    alt: "Enviro Shield applicator installing seamless industrial epoxy floor coating",
  },
  completed: {
    src: "/images/home/about/about-us-home-3.png",
    alt: "Completed seamless waterproof protective rooftop coating",
  },
};

const clientLogos = [
  {
    src: "/images/client-images/brac-university.png",
    alt: "BRAC University",
  },
  {
    src: "/images/client-images/united-group.png",
    alt: "United Group",
  },
  {
    src: "/images/client-images/le-meridien.png",
    alt: "Le Meridien",
  },
  {
    src: "/images/client-images/meghna-group-of-industries.png",
    alt: "Meghna Group of Industries",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Option 2: Scroll-driven interactive paint stroke
  // Unmasks from left to right smoothly as the user scrolls into the section, completing when the header reaches upper-center
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "start 45%"],
  });

  const rightInset = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const clipPath = useTransform(rightInset, (v) => `inset(0% ${v}% 0% 0%)`);
  const activeClipPath = reduce ? "inset(0% 0% 0% 0%)" : clipPath;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden py-16 md:py-20 2xl:py-[112px]"
    >
      {/* Scroll-Driven Paint Brush Stroke (Option 2: unmasks smoothly left-to-right with scroll) */}
      <motion.div
        style={{
          clipPath: activeClipPath,
          WebkitClipPath: activeClipPath,
        }}
        className="pointer-events-none absolute top-0 md:-top-2 lg:top-0 2xl:-top-14 left-0 w-full h-[260px] sm:h-[320px] md:h-[360px] lg:h-[380px] xl:h-[410px] 2xl:h-[420px] overflow-hidden z-0 select-none will-change-transform"
        aria-hidden="true"
      >
        <div className="relative w-full h-full min-w-[900px] min-[901px]:min-w-[1100px] xl:min-w-[1300px]">
          <Image
            src="/images/home/about/paint-brush-stroke.png"
            alt="Paint brush stroke"
            fill
            priority
            sizes="100vw"
            className="object-contain object-left-top opacity-100"
          />

          {/* Multi-color paint overlay masked to the brush stroke (fades out before the ferrule/handle) */}
          <div
            className="pointer-events-none absolute inset-0 mix-blend-color"
            style={{
              background:
                "linear-gradient(90deg, #7c3aed 0%, #4338ca 20%, #016edc 42%, #06b6d4 64%, #10b981 78%, transparent 84%)",
              maskImage: "url('/images/home/about/paint-brush-stroke.png')",
              WebkitMaskImage: "url('/images/home/about/paint-brush-stroke.png')",
              maskSize: "contain",
              WebkitMaskSize: "contain",
              maskPosition: "left top",
              WebkitMaskPosition: "left top",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          />
        </div>
      </motion.div>

      <Container className="relative z-10 grid grid-cols-2 items-center gap-10 xl:gap-12 2xl:gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-[50px]">
        {/* ---------- Left: image collage ---------- */}
        <Reveal dir="image">
          <div className="flex flex-col gap-4 max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[580px]">
            {/* Main Hero Photo: Engineers on Site (16:9 Landscape) */}
            <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-[20px] shadow-lg">
              <Image
                src={aboutImages.hero.src}
                alt={aboutImages.hero.alt}
                fill
                priority
                quality={95}
                sizes="(max-width: 900px) 100vw, 600px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <PhotoFx />

              {/* Floating Social Proof Card */}
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-3 rounded-2xl border border-white/40 bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-md max-[600px]:bottom-3 max-[600px]:left-3 max-[600px]:px-3 max-[600px]:py-2">
                <div className="flex items-center">
                  {clientLogos.map((logo, i) => (
                    <span
                      key={logo.src}
                      className={`relative grid h-8 w-8 place-items-center overflow-hidden rounded-full border-2 border-white bg-white p-1 shadow-sm ring-1 ring-slate-200/70 max-[600px]:h-7 max-[600px]:w-7 ${
                        i > 0 ? "-ml-2" : ""
                      }`}
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={24}
                        height={24}
                        className="h-full w-full object-contain"
                      />
                    </span>
                  ))}
                  <span
                    className="-ml-2 grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-blue text-xs font-bold text-white shadow-sm max-[600px]:h-7 max-[600px]:w-7"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </div>
                <div>
                  <span className="block text-[13px] font-bold leading-tight text-navy max-[600px]:text-[12px]">
                    500+ Projects
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 max-[600px]:text-[10px]">
                    Happy Customers
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row: 2 Complementary Images Side by Side (~2:1 Landscape) */}
            <div className="grid grid-cols-2 gap-4 max-[500px]:gap-3">
              <div className="group relative aspect-[2/1] overflow-hidden rounded-[18px] shadow-md ring-1 ring-navy/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:ring-paint-orange/40">
                <Image
                  src={aboutImages.application.src}
                  alt={aboutImages.application.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 900px) 50vw, 300px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <PhotoFx />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/15 to-transparent"
                />
                <div className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-paint-orange/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:translate-x-0.5 max-[600px]:hidden">
                  <Layers size={11} className="text-white" />
                  <span>Epoxy &amp; PU</span>
                </div>
                <div className="absolute inset-x-3 bottom-2.5 z-10 flex items-center justify-between gap-2 transition-transform duration-300 group-hover:-translate-y-0.5 max-[600px]:inset-x-2.5 max-[600px]:bottom-2">
                  <span className="text-[12px] font-bold leading-tight text-white drop-shadow-sm max-[600px]:text-[11px]">
                    Seamless Flooring
                  </span>
                  <span className="rounded-full border border-white/25 bg-paint-purple/75 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm backdrop-blur-md max-[600px]:hidden">
                    In-House Chem
                  </span>
                </div>
              </div>

              <div className="group relative aspect-[2/1] overflow-hidden rounded-[18px] shadow-md ring-1 ring-navy/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:ring-paint-cyan/40">
                <Image
                  src={aboutImages.completed.src}
                  alt={aboutImages.completed.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 900px) 50vw, 300px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <PhotoFx />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/15 to-transparent"
                />
                <div className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-paint-cyan/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:translate-x-0.5 max-[600px]:hidden">
                  <ShieldCheck size={11} className="text-white" />
                  <span>7-Layer Seal</span>
                </div>
                <div className="absolute inset-x-3 bottom-2.5 z-10 flex items-center justify-between gap-2 transition-transform duration-300 group-hover:-translate-y-0.5 max-[600px]:inset-x-2.5 max-[600px]:bottom-2">
                  <span className="text-[12px] font-bold leading-tight text-white drop-shadow-sm max-[600px]:text-[11px]">
                    Turnkey Rooftop
                  </span>
                  <span className="rounded-full border border-white/25 bg-paint-green/75 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm backdrop-blur-md max-[600px]:hidden">
                    UV Shield
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeader
            eyebrow="ABOUT ENVIRO SHIELD"
            title="Protecting structures. Extending life."
            eyebrowClassName="text-blue min-[901px]:text-navy 2xl:text-white 2xl:drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]"
            titleClassName="text-navy min-[901px]:text-white min-[901px]:drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
            text="Founded in Australia in 2009, EnviroShield Pvt. Ltd. is a trusted company in waterproofing, flooring, and protective coating solutions. Operating in Bangladesh since 2017 with in-house construction chemical manufacturing and imported raw materials from the UK, Germany, Australia, and China, we deliver durable, high-performance solutions for residential, commercial, and industrial projects."
            headingId="about-heading"
          />

          <StaggerContainer className="mb-[30px] grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-x-[22px] sm:gap-y-[15px] min-[901px]:grid-cols-1 xl:grid-cols-2">
            {[
              { text: "Australian Brand Founded in 2009", dot: "bg-paint-purple" },
              { text: "Operating in Bangladesh Since 2017", dot: "bg-paint-sky" },
              { text: "Proven 7-Layer Waterproofing System", dot: "bg-paint-cyan" },
              {
                text: "Imported Raw Materials (UK, Germany, Australia, China)",
                dot: "bg-paint-green",
              },
              {
                text: "In-House Construction Chemical Manufacturing",
                dot: "bg-paint-orange",
              },
              {
                text: "20+ Certified Engineers & 130 Applicators",
                dot: "bg-paint-slate",
              },
            ].map((item) => (
              <StaggerItem
                key={item.text}
                className="flex items-center gap-2 text-[14px] font-medium text-navy"
              >
                <span
                  className={`grid h-5 w-5 flex-none place-items-center rounded-full text-white ${item.dot}`}
                  aria-hidden="true"
                >
                  <Check size={12} strokeWidth={3.5} />
                </span>
                {item.text}
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mb-7 grid grid-cols-2 gap-4 border-t border-line pt-6 xl:grid-cols-4">
            <div>
              <strong className="block text-[32px] font-extrabold tracking-[-0.04em] text-navy max-[600px]:text-[26px]">
                <AnimatedCounter value={3} suffix="M+" />
              </strong>
              <span className="text-[12px] text-ink">
                SFT Completed
              </span>
            </div>

            <div>
              <strong className="block text-[32px] font-extrabold tracking-[-0.04em] text-navy max-[600px]:text-[26px]">
                <AnimatedCounter value={130} suffix="+" />
              </strong>
              <span className="text-[12px] text-ink">
                Skilled Applicators
              </span>
            </div>

            <div>
              <strong className="block text-[32px] font-extrabold tracking-[-0.04em] text-navy max-[600px]:text-[26px]">
                <AnimatedCounter value={20} suffix="+" />
              </strong>
              <span className="text-[12px] text-ink">
                Engineers
              </span>
            </div>

            <div>
              <strong className="block text-[32px] font-extrabold tracking-[-0.04em] text-navy max-[600px]:text-[26px]">
                <AnimatedCounter value={17} suffix="+" />
              </strong>
              <span className="text-[12px] text-ink">
                Years Experience
              </span>
            </div>
          </div>

          <Button href="/about" variant="outline" color="slate">
            Discover our story
          </Button>
        </div>
      </Container>
    </section>
  );
}
