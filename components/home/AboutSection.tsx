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

          {/* Curved 6-band rainbow paint overlay following the brush stroke wave (fades out at the silver ferrule) */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              maskImage:
                "linear-gradient(90deg, #000 0%, #000 84.5%, transparent 87%)",
              WebkitMaskImage:
                "linear-gradient(90deg, #000 0%, #000 84.5%, transparent 87%)",
            }}
          >
            <div
              className="h-full w-full"
              style={{
                maskImage: "url('/images/home/about/paint-brush-stroke.png')",
                WebkitMaskImage:
                  "url('/images/home/about/paint-brush-stroke.png')",
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskPosition: "left top",
                WebkitMaskPosition: "left top",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            >
              <svg
                viewBox="0 0 1920 375"
                preserveAspectRatio="xMinYMin meet"
                className="h-full w-full opacity-95"
              >
                <defs>
                  <filter id="rainbow-blend" x="-5%" y="-10%" width="110%" height="120%">
                    <feGaussianBlur stdDeviation="1" />
                  </filter>
                </defs>
                <g filter="url(#rainbow-blend)">
                  <path
                    d="M 0,58 C 32,49.7 128,18.7 192,8 C 256,-2.7 320,-6 384,-6 C 448,-6 512,-1 576,8 C 640,17 704,32.3 768,48 C 832,63.7 896,86.8 960,102 C 1024,117.2 1088,131.8 1152,139 C 1216,146.2 1280,147.5 1344,145 C 1408,142.5 1481.7,131 1536,124 C 1590.3,117 1647.7,106.5 1670,103 L 1670,139 C 1647.7,142.7 1590.3,153.5 1536,161.3 C 1481.7,169.2 1408,182.2 1344,186 C 1280,189.8 1216,189.7 1152,183.8 C 1088,178 1024,165 960,151 C 896,137 832,115.3 768,100 C 704,84.7 640,68.5 576,59.2 C 512,49.8 448,44 384,43.8 C 320,43.7 256,46.6 192,58.2 C 128,69.7 32,104 0,113.2 Z"
                    fill="#e52421"
                  />
                  <path
                    d="M 0,110.2 C 32,101 128,66.7 192,55.2 C 256,43.6 320,40.7 384,40.8 C 448,41 512,46.8 576,56.2 C 640,65.5 704,81.7 768,97 C 832,112.3 896,134 960,148 C 1024,162 1088,175 1152,180.8 C 1216,186.7 1280,186.8 1344,183 C 1408,179.2 1481.7,166.2 1536,158.3 C 1590.3,150.5 1647.7,139.7 1670,136 L 1670,161.5 C 1647.7,165.4 1590.3,176.5 1536,185.2 C 1481.7,193.8 1408,208.5 1344,213.5 C 1280,218.5 1216,219.7 1152,215.2 C 1088,210.7 1024,199.3 960,186.5 C 896,173.7 832,153.4 768,138.5 C 704,123.6 640,106.6 576,96.8 C 512,87.1 448,80.5 384,80.2 C 320,79.8 256,82.4 192,94.8 C 128,107.3 32,144.8 0,154.8 Z"
                    fill="#f47920"
                  />
                  <path
                    d="M 0,151.8 C 32,141.8 128,104.3 192,91.8 C 256,79.4 320,76.8 384,77.2 C 448,77.5 512,84.1 576,93.8 C 640,103.6 704,120.6 768,135.5 C 832,150.4 896,170.7 960,183.5 C 1024,196.3 1088,207.7 1152,212.2 C 1216,216.7 1280,215.5 1344,210.5 C 1408,205.5 1481.7,190.8 1536,182.2 C 1590.3,173.5 1647.7,162.4 1670,158.5 L 1670,184 C 1647.7,188.2 1590.3,199.5 1536,209 C 1481.7,218.5 1408,234.8 1344,241 C 1280,247.2 1216,249.7 1152,246.5 C 1088,243.3 1024,233.6 960,222 C 896,210.4 832,191.6 768,177 C 704,162.4 640,144.6 576,134.5 C 512,124.4 448,117 384,116.5 C 320,116 256,118.2 192,131.5 C 128,144.8 32,185.7 0,196.5 Z"
                    fill="#f9c922"
                  />
                  <path
                    d="M 0,193.5 C 32,182.7 128,141.8 192,128.5 C 256,115.2 320,113 384,113.5 C 448,114 512,121.4 576,131.5 C 640,141.6 704,159.4 768,174 C 832,188.6 896,207.4 960,219 C 1024,230.6 1088,240.3 1152,243.5 C 1216,246.7 1280,244.2 1344,238 C 1408,231.8 1481.7,215.5 1536,206 C 1590.3,196.5 1647.7,185.2 1670,181 L 1670,206.5 C 1647.7,210.9 1590.3,222.5 1536,232.8 C 1481.7,243.2 1408,261 1344,268.5 C 1280,276 1216,279.7 1152,277.8 C 1088,276 1024,267.9 960,257.5 C 896,247.1 832,229.7 768,215.5 C 704,201.3 640,182.6 576,172.2 C 512,161.7 448,153.5 384,152.8 C 320,152.2 256,153.9 192,168.2 C 128,182.4 32,226.5 0,238.2 Z"
                    fill="#4eb848"
                  />
                  <path
                    d="M 0,235.2 C 32,223.5 128,179.4 192,165.2 C 256,150.9 320,149.2 384,149.8 C 448,150.5 512,158.7 576,169.2 C 640,179.6 704,198.3 768,212.5 C 832,226.7 896,244.1 960,254.5 C 1024,264.9 1088,273 1152,274.8 C 1216,276.7 1280,273 1344,265.5 C 1408,258 1481.7,240.2 1536,229.8 C 1590.3,219.5 1647.7,207.9 1670,203.5 L 1670,229 C 1647.7,233.6 1590.3,245.5 1536,256.7 C 1481.7,267.8 1408,287.2 1344,296 C 1280,304.8 1216,309.7 1152,309.2 C 1088,308.7 1024,302.2 960,293 C 896,283.8 832,267.9 768,254 C 704,240.1 640,220.6 576,209.8 C 512,199 448,190 384,189.2 C 320,188.3 256,189.7 192,204.8 C 128,219.9 32,267.3 0,279.8 Z"
                    fill="#1577d2"
                  />
                  <path
                    d="M 0,276.8 C 32,264.3 128,216.9 192,201.8 C 256,186.7 320,185.3 384,186.2 C 448,187 512,196 576,206.8 C 640,217.6 704,237.1 768,251 C 832,264.9 896,280.8 960,290 C 1024,299.2 1088,305.7 1152,306.2 C 1216,306.7 1280,301.8 1344,293 C 1408,284.2 1481.7,264.8 1536,253.7 C 1590.3,242.5 1647.7,230.6 1670,226 L 1670,262 C 1647.7,266.8 1590.3,279 1536,291 C 1481.7,303 1408,324 1344,334 C 1280,344 1216,350.2 1152,351 C 1088,351.8 1024,347 960,339 C 896,331 832,316.5 768,303 C 704,289.5 640,269.2 576,258 C 512,246.8 448,237 384,236 C 320,235 256,236 192,252 C 128,268 32,318.7 0,332 Z"
                    fill="#7e2d91"
                  />
                </g>
              </svg>
            </div>
          </div>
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
