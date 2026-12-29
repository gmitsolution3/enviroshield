import { Reveal } from "@/components/animations/reveal";
import Container from "@/components/Container";
import DottedBackground from "@/components/DottedBackground";
import { Check } from "lucide-react";

const commitments = [
  "Australian engineering standards since 2009",
  "Operating in Bangladesh since 2017",
  "In-house construction chemical manufacturing",
  "Imported raw materials from UK, Germany, Australia & China",
  "Proven Enviro Supreme 7-layer waterproofing system",
  "Dedicated team of 20+ engineers & 130 applicators",
  "Comprehensive warranty and after-sales support",
  "Over 3+ Million sq. ft. completed nationwide",
];

const COMMITMENT_THEMES = [
  { checkBg: "bg-paint-purple", hoverBorder: "hover:border-paint-purple/40" },
  { checkBg: "bg-paint-cyan", hoverBorder: "hover:border-paint-cyan/40" },
  { checkBg: "bg-paint-orange", hoverBorder: "hover:border-paint-orange/40" },
  { checkBg: "bg-paint-sky", hoverBorder: "hover:border-paint-sky/40" },
  { checkBg: "bg-paint-green", hoverBorder: "hover:border-paint-green/40" },
  { checkBg: "bg-paint-slate", hoverBorder: "hover:border-paint-slate/40" },
];

export default function CommitmentSection() {
  return (
    <section
      aria-labelledby="commitment-heading"
      className="relative overflow-hidden bg-soft py-[112px] max-[900px]:py-20 max-[600px]:py-16"
    >
      <DottedBackground />
      <Container className="grid grid-cols-2 items-center gap-10 lg:gap-14 xl:gap-[70px] max-[900px]:grid-cols-1 max-[900px]:gap-[50px]">
        <Reveal dir="up">
          <div>
            <div className="mb-[22px] flex items-center gap-[10px] text-[11px] font-extrabold uppercase tracking-[0.15em] text-blue">
              OUR COMMITMENT
            </div>

            <h2
              id="commitment-heading"
              className="mb-6 text-[clamp(34px,4vw,52px)] font-extrabold leading-[1.05] tracking-[-0.05em] text-navy"
            >
              Quality is in every layer beneath the surface.
            </h2>

            <p className="text-base leading-[1.75] text-ink">
              Dependable waterproofing and industrial flooring come from
              chemical formulation, meticulous concrete prep, and disciplined
              multi-layer execution. That is why EnviroShield controls both
              manufacturing and application.
            </p>
          </div>
        </Reveal>

        <Reveal dir="image" delay={0.15}>
          <ul className="grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
            {commitments.map((item, idx) => {
              const theme = COMMITMENT_THEMES[idx % COMMITMENT_THEMES.length];
              return (
                <li
                  key={item}
                  className={`group flex items-start gap-3 rounded-[14px] border border-transparent bg-white p-3.5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${theme.hoverBorder}`}
                >
                  <span
                    className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-white shadow-2xs transition-transform duration-300 group-hover:scale-115 ${theme.checkBg}`}
                  >
                    <Check size={13} aria-hidden="true" strokeWidth={3} />
                  </span>
                  <span className="text-[14px] font-medium leading-[1.45] text-navy">
                    {item}
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
