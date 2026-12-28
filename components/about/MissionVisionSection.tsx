import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/reveal";
import Container from "@/components/Container";
import DottedBackground from "@/components/DottedBackground";
import { SectionHeader } from "@/components/SectionHeader";
import { Check, Eye, Target } from "lucide-react";

const missionVision = [
  {
    eyebrow: "OUR MISSION",
    title: "Mission",
    text: "To provide high quality, cost effective, and durable solution through top-grade material application, and consistent execution ensuring customer satisfaction at every step.",
    icon: Target,
    accent: "blue",
    highlights: [
      "Cost-effective & durable formulations",
      "Top-grade material application",
      "Customer satisfaction at every single step",
    ],
  },
  {
    eyebrow: "OUR VISION",
    title: "Vision",
    text: "To be the leading and most trusted waterproofing & protective solutions company in Bangladesh, covering brands in quality, innovation, and long-term performance.",
    icon: Eye,
    accent: "navy",
    highlights: [
      "Leading & most trusted waterproofing partner",
      "Uncompromising quality & technical innovation",
      "Guaranteed long-term structural performance",
    ],
  },
];

export default function MissionVisionSection() {
  return (
    <section
      aria-labelledby="mission-vision-heading"
      className="relative overflow-hidden bg-mist/80 py-[112px] max-[900px]:py-20 max-[600px]:py-16"
    >
      <DottedBackground />

      <Container>
        <Reveal dir="up">
          <SectionHeader
            eyebrow="PURPOSE & DIRECTION"
            title="Guiding purpose. Enduring vision."
            text="The foundational standards and ambitions that drive every formulation, chemical process, and protective installation we deliver across Bangladesh."
            headingId="mission-vision-heading"
          />
        </Reveal>

        <StaggerContainer className="mt-14 grid grid-cols-2 gap-8 max-[900px]:grid-cols-1">
          {missionVision.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.eyebrow}>
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-line/90 bg-white p-8 shadow-[0_4px_24px_rgba(0,51,78,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-blue/40 hover:shadow-[0_24px_54px_rgba(0,51,78,0.14)] sm:p-10">
                  {/* Top colored signature accent line */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1.5 transition-all duration-500 group-hover:h-2 ${
                      item.accent === "blue" ? "bg-blue" : "bg-navy"
                    }`}
                  />

                  {/* Faint watermark icon in background with hover tilt */}
                  <Icon
                    size={240}
                    className="pointer-events-none absolute -bottom-12 -right-12 text-navy/[0.025] transition-all duration-700 ease-out group-hover:scale-115 group-hover:-rotate-12 group-hover:text-blue/[0.06]"
                    aria-hidden="true"
                  />

                  <div>
                    {/* Header badge & interactive animated icon */}
                    <div className="mb-7 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-blue/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-blue shadow-2xs">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-blue" />
                        </span>
                        {item.eyebrow}
                      </span>

                      <span className="grid size-14 place-items-center rounded-2xl bg-mist text-navy shadow-xs transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-blue group-hover:text-white group-hover:shadow-md">
                        <Icon size={26} strokeWidth={2.2} />
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mb-4 text-[26px] font-extrabold tracking-[-0.03em] text-navy transition-colors duration-300 group-hover:text-blue sm:text-[32px]">
                      {item.title}
                    </h3>

                    {/* Statement */}
                    <p className="text-[15px] leading-[1.8] text-ink sm:text-[16px]">
                      {item.text}
                    </p>
                  </div>

                  {/* Highlights checklist with hover interaction */}
                  <div className="mt-8 border-t border-line/70 pt-6">
                    <ul className="space-y-3">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-3 text-xs font-semibold text-navy/90 transition-transform duration-200 group-hover:translate-x-1 sm:text-[13px]"
                        >
                          <span className="grid size-5 flex-none place-items-center rounded-full bg-blue/10 text-blue transition-colors duration-300 group-hover:bg-blue group-hover:text-white">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
