import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/reveal";
import Container from "@/components/Container";
import DottedBackground from "@/components/DottedBackground";
import { SectionHeader } from "@/components/SectionHeader";
import { Check, Compass, HandHeart, Leaf, Sparkles, Users } from "lucide-react";
import Image from "next/image";

const values = [
  {
    icon: Compass,
    title: "Technical Expertise",
    text: "Our Australian-certified leadership and experienced civil engineers ensure exact technical execution on every substrate.",
  },
  {
    icon: Leaf,
    title: "Quality Materials",
    text: "We import raw materials from UK, Germany, Australia, and China, complemented by local in-house chemical manufacturing.",
  },
  {
    icon: HandHeart,
    title: "Customer Focus",
    text: "We work directly with building owners, project managers, and architects to solve difficult waterproofing and flooring challenges.",
  },
  {
    icon: Sparkles,
    title: "Quality Workmanship",
    text: "From diamond-wheel concrete grinding to multi-layer spray application, our 130+ applicators maintain high precision.",
  },
  {
    icon: Users,
    title: "Reliable Partnership",
    text: "We build long-term relationships through transparent project estimates, honest engineering counsel, and standing behind our warranties.",
  },
  {
    icon: Check,
    title: "Built to Last",
    text: "Our solutions are engineered to withstand Bangladesh's extreme monsoon seasons and harsh UV conditions for years to come.",
  },
];

const VALUE_THEMES = [
  {
    cardHover: "hover:border-paint-orange",
    iconBox:
      "bg-paint-orange/12 text-paint-orange group-hover:bg-paint-orange group-hover:text-white",
    titleHover: "group-hover:text-paint-orange",
  },
  {
    cardHover: "hover:border-paint-green",
    iconBox:
      "bg-paint-green/12 text-paint-green group-hover:bg-paint-green group-hover:text-white",
    titleHover: "group-hover:text-paint-green",
  },
  {
    cardHover: "hover:border-paint-purple",
    iconBox:
      "bg-paint-purple/12 text-paint-purple group-hover:bg-paint-purple group-hover:text-white",
    titleHover: "group-hover:text-paint-purple",
  },
  {
    cardHover: "hover:border-paint-sky",
    iconBox:
      "bg-paint-sky/12 text-paint-sky group-hover:bg-paint-sky group-hover:text-white",
    titleHover: "group-hover:text-paint-sky",
  },
  {
    cardHover: "hover:border-paint-cyan",
    iconBox:
      "bg-paint-cyan/12 text-paint-cyan group-hover:bg-paint-cyan group-hover:text-white",
    titleHover: "group-hover:text-paint-cyan",
  },
  {
    cardHover: "hover:border-paint-slate",
    iconBox:
      "bg-paint-slate/12 text-paint-slate group-hover:bg-paint-slate group-hover:text-white",
    titleHover: "group-hover:text-paint-slate",
  },
];

export default function ValuesSection() {
  return (
    <section
      aria-labelledby="values-heading"
      className="relative overflow-hidden pb-[112px] max-[900px]:pb-20 max-[600px]:pb-16"
    >
      <DottedBackground color="slate" />

      {/* Dark Editorial Header Band with Handshake Visual */}
      <div className="relative flex min-h-[340px] items-center overflow-hidden bg-navy pt-16 pb-28 sm:min-h-[380px] sm:pt-20 sm:pb-32">
        <Image
          src="/images/about-us/Values Visual.png"
          alt="EnviroShield partnership and commitment to quality"
          fill
          quality={95}
          sizes="100vw"
          className="pointer-events-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/70 to-navy/55"
        />

        <Container className="relative z-10">
          <Reveal dir="up">
            <SectionHeader
              eyebrow="WHAT WE VALUE"
              title="The principles behind every solution."
              text="The standards that guide how we formulate chemicals, execute projects, and build long-term relationships with clients."
              light
              align="left"
              headingId="values-heading"
            />
          </Reveal>
        </Container>
      </div>

      {/* Overlapping 6-Card Grid */}
      <Container className="relative z-10 -mt-16 sm:-mt-20">
        <StaggerContainer className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
          {values.map((value, idx) => {
            const Icon = value.icon;
            const theme = VALUE_THEMES[idx % VALUE_THEMES.length];

            return (
              <StaggerItem key={value.title}>
                <div
                  className={`group h-full rounded-[20px] border border-line bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${theme.cardHover}`}
                >
                  <span
                    className={`mb-6 grid size-13 place-items-center rounded-[14px] shadow-2xs transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${theme.iconBox}`}
                  >
                    <Icon size={24} aria-hidden="true" strokeWidth={2.2} />
                  </span>

                  <h3
                    className={`mb-[10px] text-[20px] font-semibold text-navy transition-colors duration-300 ${theme.titleHover}`}
                  >
                    {value.title}
                  </h3>

                  <p className="text-[14px] leading-[1.7] text-ink">
                    {value.text}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
