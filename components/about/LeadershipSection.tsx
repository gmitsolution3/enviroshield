import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/reveal";
import Container from "@/components/Container";
import DottedBackground from "@/components/DottedBackground";
import { SectionHeader } from "@/components/SectionHeader";
import { GraduationCap } from "lucide-react";
import Image from "next/image";
import { PhotoFx } from "@/components/PhotoFx";

const leaders = [
  {
    name: "Engr. Tony Stephen",
    role: "Founder, EnviroShield Pvt. Ltd. Australia",
    badge: "FOUNDER & CHIEF ADVISER",
    image: "/images/leadership/ceo.png",
    alt: "Engr. Tony Stephen, Founder of EnviroShield Pvt. Ltd. Australia",
    credentials: [
      "BSc Engineer, Swinburne University of Technology, Australia",
      "Certificate III in Construction Waterproofing, Australia",
    ],
    bio: "Engr. Tony Stephen founded EnviroShield in Australia in 2009. With extensive background in Australian engineering construction standards and advanced polymer waterproofing chemistry, he acts as Chief Technical Adviser guiding international quality formulations, material sourcing, and structural diagnostics.",
  },
  {
    name: "Engr. Mohammad Mahbubur Rahman",
    role: "Managing Director, EnviroShield Pvt. Ltd. (Bangladesh)",
    badge: "MANAGING DIRECTOR",
    image: "/images/leadership/md.png",
    alt: "Engr. Mohammad Mahbubur Rahman, Managing Director of EnviroShield Bangladesh",
    credentials: [
      "MSc Engineer (IUT)",
      "Certificate III in Construction Waterproofing, Australia",
    ],
    bio: "Engr. Mohammad Mahbubur Rahman oversees EnviroShield's Bangladesh expansion and operations since 2017. Certified in construction waterproofing in Australia and holding a post-graduate master's degree in engineering from IUT, he directs an expert engineering corps and over 130 applicators nationwide.",
  },
];

const LEADER_THEMES = [
  {
    cardHover: "hover:border-paint-sky/50",
    badgeText: "text-paint-sky",
    nameHover: "group-hover:text-paint-sky",
    credBox: "bg-paint-sky/10 text-paint-sky",
  },
  {
    cardHover: "hover:border-paint-cyan/50",
    badgeText: "text-paint-cyan",
    nameHover: "group-hover:text-paint-cyan",
    credBox: "bg-paint-cyan/10 text-paint-cyan",
  },
];

export default function LeadershipSection() {
  return (
    <section
      aria-labelledby="leadership-heading"
      className="relative overflow-hidden py-[112px] max-[900px]:py-20 max-[600px]:py-16"
    >
      <DottedBackground color="cyan" />
      <Container>
        <Reveal dir="up">
          <SectionHeader
            title="Guiding vision."
            text="Led by Australian educated, certified engineers with decades of expertise in waterproofing chemistry and structural diagnostics."
            headingId="leadership-heading"
          />
        </Reveal>

        <StaggerContainer className="mt-14 grid grid-cols-2 gap-8 max-[900px]:grid-cols-1">
          {leaders.map((leader, idx) => {
            const theme = LEADER_THEMES[idx % LEADER_THEMES.length];
            return (
              <StaggerItem key={leader.name}>
                <div
                  className={`group flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${theme.cardHover}`}
                >
                  {/* Header with image & credentials */}
                  <div className="grid grid-cols-[170px_1fr] gap-6 border-b border-line bg-mist/50 p-7 max-[600px]:grid-cols-1 max-[600px]:text-center">
                    <div className="group/photo relative mx-auto aspect-square w-full max-w-[170px] overflow-hidden rounded-2xl border border-line bg-white shadow-inner max-[600px]:max-w-[180px]">
                      <Image
                        src={leader.image}
                        alt={leader.alt}
                        fill
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                        sizes="(max-width: 600px) 180px, 170px"
                      />
                      <PhotoFx />
                    </div>

                    <div className="flex flex-col justify-center">
                      <div className="mb-1.5 flex items-center gap-2 max-[600px]:justify-center">
                        <span
                          className={`text-[11px] font-black uppercase tracking-wider ${theme.badgeText}`}
                        >
                          {leader.badge}
                        </span>
                      </div>

                      <h3
                        className={`text-xl font-extrabold text-navy transition-colors duration-300 sm:text-2xl ${theme.nameHover}`}
                      >
                        {leader.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-ink">
                        {leader.role}
                      </p>

                      <div className="mt-4 space-y-2 text-left max-[600px]:text-center">
                        {leader.credentials.map((cred) => (
                          <div
                            key={cred}
                            className="flex items-start gap-2 text-xs font-medium text-slate-700 max-[600px]:justify-center"
                          >
                            <span
                              className={`grid size-5 flex-none place-items-center rounded-md shadow-2xs ${theme.credBox}`}
                            >
                              <GraduationCap size={13} aria-hidden="true" />
                            </span>
                            <span>{cred}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bio text */}
                  <div className="flex-1 p-7">
                    <p className="text-sm leading-relaxed text-ink sm:text-[15px]">
                      {leader.bio}
                    </p>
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
