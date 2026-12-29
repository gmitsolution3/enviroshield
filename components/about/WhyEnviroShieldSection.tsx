import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/reveal";
import Container from "@/components/Container";
import DottedBackground from "@/components/DottedBackground";
import { SectionHeader } from "@/components/SectionHeader";
import {
  Award,
  Building2,
  Globe,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import Image from "next/image";

const reasons = [
  {
    icon: Globe,
    title: "Imported High-Grade Raw Materials",
    text: "Directly imported from the UK, Germany, Australia, and China, ensuring chemical durability that stands up to Bangladesh's climate.",
  },
  {
    icon: Layers,
    title: "Proven 7-Layer Waterproofing System",
    text: "Our proprietary Enviro Supreme seven-layer method provides a seamless, monolithic 3mm–4mm elastomeric barrier.",
  },
  {
    icon: Award,
    title: "17+ Years of Industry Experience",
    text: "Established in Australia in 2009 and operating in Bangladesh since 2017 with decades of combined engineering expertise.",
  },
  {
    icon: ShieldCheck,
    title: "Strong After-Sales Support",
    text: "Full technical site inspections, comprehensive warranty compliance, and dedicated client follow-up across all projects.",
  },
  {
    icon: Building2,
    title: "Trusted Across All Sectors",
    text: "Successfully completed over 3+ Million SFT for residential homes, commercial towers, and heavy industrial complexes.",
  },
  {
    icon: Users,
    title: "Certified Engineers & Skilled Applicators",
    text: "Over 20 qualified engineers and 130 trained applicators equipped with modern sprayers, grinders, and testing equipment.",
  },
];

const REASON_THEMES = [
  {
    cardHover: "hover:bg-paint-purple",
    iconBox:
      "bg-paint-purple text-white group-hover:bg-white group-hover:text-paint-purple",
  },
  {
    cardHover: "hover:bg-paint-sky",
    iconBox:
      "bg-paint-sky text-white group-hover:bg-white group-hover:text-paint-sky",
  },
  {
    cardHover: "hover:bg-paint-cyan",
    iconBox:
      "bg-paint-cyan text-white group-hover:bg-white group-hover:text-paint-cyan",
  },
  {
    cardHover: "hover:bg-paint-green",
    iconBox:
      "bg-paint-green text-white group-hover:bg-white group-hover:text-paint-green",
  },
  {
    cardHover: "hover:bg-paint-orange",
    iconBox:
      "bg-paint-orange text-white group-hover:bg-white group-hover:text-paint-orange",
  },
  {
    cardHover: "hover:bg-paint-slate",
    iconBox:
      "bg-paint-slate text-white group-hover:bg-white group-hover:text-paint-slate",
  },
];

export default function WhyEnviroShieldSection() {
  return (
    <section
      aria-labelledby="why-enviroshield-heading"
      className="relative overflow-x-clip bg-soft py-[112px] max-[900px]:py-20 max-[600px]:py-16"
    >
      <DottedBackground color="orange" />
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
          {/* Left Sticky Column: Header + Scene Visual */}
          <div className="lg:sticky lg:top-28">
            <Reveal dir="up">
              <SectionHeader
                eyebrow="WHY CHOOSE ENVIROSHIELD"
                title="Engineered precision. Proven long-term protection."
                text="We combine imported raw materials, local in-house chemical manufacturing, and Australian certified application standards to safeguard buildings across Bangladesh."
                headingId="why-enviroshield-heading"
              />
            </Reveal>

            <Reveal dir="image" delay={0.1}>
              <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/about-us/Why Choose Scene.png"
                  alt="EnviroShield completed waterproof rooftop installation"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-contain object-center mix-blend-multiply"
                />
              </div>
            </Reveal>
          </div>

          {/* Right Column: 6 Colorful Reason Cards */}
          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {reasons.map((reason, idx) => {
              const Icon = reason.icon;
              const theme = REASON_THEMES[idx % REASON_THEMES.length];

              return (
                <StaggerItem key={reason.title}>
                  <div
                    className={`group relative h-full rounded-[20px] bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${theme.cardHover}`}
                  >
                    <span
                      className={`mb-5 grid size-12 place-items-center rounded-[14px] shadow-sm transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 ${theme.iconBox}`}
                    >
                      <Icon size={22} aria-hidden="true" strokeWidth={2.2} />
                    </span>

                    <h3 className="mb-2.5 text-[18px] font-bold leading-[1.3] text-navy transition-colors duration-300 group-hover:text-white">
                      {reason.title}
                    </h3>

                    <p className="text-[14px] leading-[1.65] text-ink transition-colors duration-300 group-hover:text-white/85">
                      {reason.text}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}
