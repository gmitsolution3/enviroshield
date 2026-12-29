import { AnimatedCounter } from "@/components/animations/animated-counter";
import { StaggerContainer, StaggerItem } from "@/components/animations/reveal";
import Container from "@/components/Container";

const stats = [
  {
    value: 3,
    suffix: "M+",
    label: "Million SFT Completed",
    desc: "Across Residential, Commercial & Industrial Projects",
  },
  {
    value: 130,
    suffix: "+",
    label: "Skilled Applicators",
    desc: "Trained in Surface Prep & Spray Application",
  },
  {
    value: 20,
    suffix: "+",
    label: "Certified Engineers",
    desc: "Civil & Chemical Material Specialists",
  },
  {
    value: 17,
    suffix: "+",
    label: "Years Experience",
    desc: "Australian Standards Established in 2009",
  },
];

const STAT_SWATCHES = [
  "bg-paint-orange",
  "bg-paint-green",
  "bg-paint-purple",
  "bg-paint-cyan",
];

export default function StatsSection() {
  return (
    <section
      aria-label="Enviro Shield at a glance"
      className="relative overflow-hidden bg-gradient-to-r from-blue via-[#116ddb] to-blue text-white"
    >
      {/* Subtle patterned overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"
      />

      <Container>
        <StaggerContainer className="grid grid-cols-4 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
          {stats.map((stat, idx) => (
            <StaggerItem
              key={stat.label}
              className="group relative border-l border-white/20 px-8 py-14 transition-colors duration-300 hover:bg-white/10 first:border-l-0 max-[900px]:border-b max-[900px]:[&:nth-child(odd)]:border-l-0 max-[600px]:border-l-0 max-[600px]:px-0 max-[600px]:py-8"
            >
              <span
                aria-hidden="true"
                className={`mb-4 block h-1.5 w-10 rounded-full transition-all duration-300 group-hover:w-14 ${STAT_SWATCHES[idx % STAT_SWATCHES.length]}`}
              />
              <div className="mb-2 text-[clamp(42px,4.6vw,64px)] font-extrabold leading-none tracking-[-0.05em] transition-transform duration-300 group-hover:scale-105">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[15px] font-bold text-white">{stat.label}</p>
              <p className="mt-1 text-xs text-white/70">{stat.desc}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
