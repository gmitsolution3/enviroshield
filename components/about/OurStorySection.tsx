import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/reveal";
import Container from "@/components/Container";
import { Check } from "lucide-react";
import { Fredoka } from "next/font/google";
import Image from "next/image";
import { PhotoFx } from "./PhotoFx";

const noodleFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const storyHighlights = [
  "Australian Brand Founded in 2009",
  "Operating in Bangladesh Since 2017",
  "In-House Construction Chemical Manufacturing",
  "Imported Raw Materials (UK, Germany, Australia, China)",
  "Over 3+ Million SFT Completed Nationwide",
];

const STORY_CHECK_COLORS = [
  "bg-paint-sky",
  "bg-paint-cyan",
  "bg-paint-green",
  "bg-paint-purple",
  "bg-paint-orange",
];

export default function OurStorySection() {
  return (
    <section
      aria-labelledby="our-story-heading"
      className="relative overflow-hidden py-[112px] max-[900px]:py-20 max-[600px]:py-16"
    >
      {/* Ambient background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue/[0.04] blur-3xl"
      />

      <Container className="grid grid-cols-2 items-center gap-10 lg:gap-14 xl:gap-[80px] max-[900px]:grid-cols-1 max-[900px]:gap-[50px]">
        <Reveal dir="image">
          <div className="flex flex-col gap-4">
            {/* Full-width 16:9 Team Photo (who-we-are-2.png) */}
            <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-[20px] shadow-md">
              <Image
                src="/images/who-we-are-2.png"
                alt="Enviro Shield leadership and engineering team"
                fill
                priority
                quality={95}
                sizes="(max-width: 900px) 100vw, 600px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <PhotoFx />
            </div>

            {/* Action Shot (who-we-are-1.png) + Australian Heritage Experience Card */}
            <div className="grid grid-cols-[1.15fr_0.85fr] gap-4 max-[540px]:grid-cols-1">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[20px] shadow-sm max-[540px]:aspect-[16/10]">
                <Image
                  src="/images/who-we-are-1.png"
                  alt="Enviro Shield specialist inspecting waterproof coating"
                  fill
                  quality={95}
                  sizes="(max-width: 900px) 60vw, 350px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <PhotoFx />
              </div>

              <div className="relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-line bg-white p-5 shadow-xs sm:p-6">
                {/* Subtle elevation contour watermark */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 260"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d="M-20 210 C 40 175, 110 225, 175 180 C 235 140, 275 165, 340 120"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="text-blue/15"
                  />
                  <path
                    d="M-20 175 C 55 135, 120 190, 190 145 C 250 105, 285 130, 340 85"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="text-blue/15"
                  />
                  <path
                    d="M-20 140 C 70 95, 130 155, 205 110 C 260 75, 295 95, 340 50"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="text-navy/10"
                  />
                  <path
                    d="M-20 245 C 35 215, 100 255, 165 215 C 225 180, 270 200, 340 160"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="text-navy/10"
                  />
                </svg>

                {/* Top Row with Circular Heritage Seal */}
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="border-l-2 border-blue pl-2.5 pt-0.5">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blue">
                      Australian
                    </span>
                    <span className="mt-0.5 block text-[17px] font-bold leading-none tracking-[-0.02em] text-navy">
                      Heritage
                    </span>
                  </div>

                  {/* Circular Engineering Heritage Stamp */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    className="h-[88px] w-[88px] shrink-0 select-none sm:h-24 sm:w-24"
                  >
                    <defs>
                      <path
                        id="heritage-seal-ring"
                        d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <circle
                      cx="50"
                      cy="50"
                      r="46"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                      className="text-blue/45"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="26"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.1"
                      className="text-navy/20"
                    />
                    <text
                      className="fill-navy/80 font-mono text-[8.2px] font-bold uppercase"
                      letterSpacing="1.5"
                    >
                      <textPath href="#heritage-seal-ring" startOffset="0%">
                        AUSTRALIAN HERITAGE • SINCE 2009 •
                      </textPath>
                    </text>
                    <text
                      x="50"
                      y="54"
                      textAnchor="middle"
                      className="fill-blue font-mono text-[13px] font-bold"
                    >
                      2009
                    </text>
                  </svg>
                </div>

                {/* Centerpiece 17+ */}
                <div className="relative z-10 my-2">
                  <div
                    className={`${noodleFont.className} text-[62px] font-bold leading-none tracking-[-0.03em] text-navy tabular-nums sm:text-[72px]`}
                  >
                    17<span className="text-blue">+</span>
                  </div>
                </div>

                {/* Bottom Caption */}
                <div className="relative z-10 border-t border-slate-200/90 pt-3">
                  <p className="text-[15px] font-bold leading-snug tracking-[-0.01em] text-navy sm:text-[16px]">
                    Years Industry Experience
                  </p>
                  <p className="mt-1 text-[12px] font-semibold text-navy/80 tabular-nums">
                    Australia <span className="text-blue">2009</span>
                    <span className="mx-1.5 text-blue/60">·</span>
                    Bangladesh <span className="text-blue">2017</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal dir="up" delay={0.15}>
          <div>
            <div className="mb-[22px] flex items-center gap-[10px] text-[11px] font-extrabold uppercase tracking-[0.15em] text-blue">
              WHO WE ARE
            </div>

            <h2
              id="our-story-heading"
              className="mb-6 text-[clamp(34px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-navy"
            >
              Built on Australian expertise.
              <br />
              Proven in Bangladesh.
            </h2>

            <p className="mb-4 text-[16px] leading-[1.75] font-medium text-navy/90">
              Founded in Australia in 2009, EnviroShield Pvt. Ltd. is a trusted
              company in waterproofing, flooring, and protective coating
              solutions.
            </p>

            <p className="mb-4 text-[15px] leading-[1.75] text-ink">
              Since 2017, EnviroShield has been operating in Bangladesh with
              advanced Waterproofing systems, Epoxy flooring, PU flooring, and
              in-house construction chemical manufacturing.
            </p>

            <p className="mb-6 text-[15px] leading-[1.75] text-ink">
              The company provides durable, high-performance solutions for
              residential, commercial, and industrial projects. With raw
              materials imported from the UK, Germany, Australia, and China, we
              formulate systems specifically engineered to endure extreme
              monsoons, UV exposure, and thermal slab movement.
            </p>

            <StaggerContainer className="divide-y divide-line border-y border-line">
              {storyHighlights.map((item, idx) => (
                <StaggerItem
                  key={item}
                  className="flex items-center gap-3 py-3 text-[14px] font-medium text-navy sm:text-[15px]"
                >
                  <span
                    className={`grid size-5 shrink-0 place-items-center rounded-full text-white shadow-xs ${STORY_CHECK_COLORS[idx % STORY_CHECK_COLORS.length]}`}
                  >
                    <Check size={13} aria-hidden="true" strokeWidth={3} />
                  </span>
                  {item}
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
