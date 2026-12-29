import { Reveal } from "@/components/animations/reveal";
import Container from "@/components/Container";
import DottedBackground from "@/components/DottedBackground";
import { Check } from "lucide-react";
import Image from "next/image";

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

const COMMITMENT_DOT_COLORS = [
  "bg-paint-purple",
  "bg-paint-cyan",
  "bg-paint-orange",
  "bg-paint-sky",
  "bg-paint-green",
  "bg-paint-slate",
];

export default function CommitmentSection() {
  return (
    <section
      aria-labelledby="commitment-heading"
      className="relative overflow-hidden bg-white py-20 lg:flex lg:min-h-[620px] lg:items-center lg:py-24"
    >
      <DottedBackground color="green" />

      {/* Desktop full-height uncropped visual feathered seamlessly into the dotted background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[72%] lg:block [mask-image:linear-gradient(to_right,transparent_0%,black_28%,black_100%)]"
      >
        <Image
          src="/images/about-us/Commitment Visual Landscape.png"
          alt=""
          fill
          quality={95}
          sizes="75vw"
          className="object-contain object-right"
        />
      </div>

      <Container className="relative z-10">
        <div className="max-w-[540px]">
          <Reveal dir="up">
            <div>
              <div className="mb-4 flex items-center gap-[10px] text-[11px] font-extrabold uppercase tracking-[0.15em] text-blue">
                OUR COMMITMENT
              </div>

              <h2
                id="commitment-heading"
                className="mb-4 text-[clamp(32px,3.6vw,48px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-navy"
              >
                Quality is in every layer beneath the surface.
              </h2>

              <p className="text-[15px] leading-[1.7] text-ink/90">
                Dependable waterproofing and industrial flooring come from
                chemical formulation, meticulous concrete prep, and disciplined
                multi-layer execution. That is why EnviroShield controls both
                manufacturing and application.
              </p>
            </div>
          </Reveal>

          <Reveal dir="image" delay={0.12}>
            <ul className="mt-6 grid grid-cols-1 gap-y-2 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-2.5">
              {commitments.map((item, idx) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className={`mt-1 grid size-4 shrink-0 place-items-center rounded-full text-white ${COMMITMENT_DOT_COLORS[idx % COMMITMENT_DOT_COLORS.length]}`}
                  >
                    <Check size={10} aria-hidden="true" strokeWidth={3.2} />
                  </span>
                  <span className="text-[13.5px] font-medium leading-snug text-navy">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Mobile/Tablet full uncropped visual */}
        <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl lg:hidden">
          <Image
            src="/images/about-us/Commitment Visual Landscape.png"
            alt="EnviroShield PU AquaShield protective building coating"
            fill
            quality={95}
            sizes="100vw"
            className="object-contain object-center"
          />
        </div>
      </Container>
    </section>
  );
}
