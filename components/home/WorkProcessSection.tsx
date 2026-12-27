"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Layers, Paintbrush, ShieldCheck, Sun } from "lucide-react";
import { StaggerContainer, StaggerItem } from "../animations/reveal";
import Container from "../Container";
import DottedBackground from "../DottedBackground";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";
import { SevenLayerDiagram } from "./SevenLayerDiagram";

const steps = [
  {
    number: "01",
    coat: "Layer 1 • 150–200 µm DFT",
    title: "LatexShield — Primer Coat",
    description:
      "Penetrates concrete, improves adhesion and builds the first waterproof barrier.",
    icon: Layers,
    badgeText: "Layer 01 • LatexShield (150–200 µm DFT)",
    badgeDetail:
      "Penetrates concrete, improves adhesion & builds the first waterproof barrier",
  },
  {
    number: "02",
    coat: "Layers 2 & 3 • 2,000–2,500 µm DFT",
    title: "BondShield + 5% LatexShield — Levelling",
    description:
      "Fills pores and minor cracks, levelling the surface for the membrane.",
    icon: Paintbrush,
    badgeText:
      "Layers 02–03 • BondShield + 5% LatexShield (2,000–2,500 µm DFT)",
    badgeDetail:
      "Fills pores and minor cracks, levels the surface & creates an even base",
  },
  {
    number: "03",
    coat: "Layers 4 & 5 • 200–300 µm DFT",
    title: "GumShield / AquaShield — Elastic Membrane",
    description:
      "200% elastic membrane that flexes with thermal roof movement.",
    icon: ShieldCheck,
    badgeText: "Layers 04–05 • GumShield / AquaShield Basecoat (200–300 µm DFT)",
    badgeDetail: "200% Elongation • Stretches with thermal movement",
  },
  {
    number: "04",
    coat: "Layers 6 & 7 • 200–250 µm DFT",
    title: "PU AquaShield — Reflective Top Coats",
    description:
      "Solar-reflective, UV and algae-resistant finish for a cooler, watertight roof.",
    icon: Sun,
    badgeText: "Layers 06–07 • PU AquaShield (200–250 µm DFT)",
    badgeDetail: "Solar-reflective, UV, algae & fungus resistant",
  },
];

const WHY_CHOOSE_POINTS = [
  "Complete protection from leaks and dampness",
  "Bridges cracks and flexes with the roof",
  "Reflects heat for a cooler top floor",
  "Each layer properly cured for long life",
  "Applied by EnviroShield's expert team since 2009",
];

export default function WorkProcessSection() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isInspecting, setIsInspecting] = useState<boolean>(false);

  const activeStepData = useMemo(
    () => steps[activeStep] ?? steps[0],
    [activeStep],
  );

  return (
    <section
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-mist py-16 md:py-20 lg:py-28"
    >
      <DottedBackground />

      {/* Subtle architectural paint roller accent */}
      <div
        className="pointer-events-none absolute -top-8 -left-10 z-0 w-[200px] origin-top-left max-[900px]:w-[150px] max-[600px]:w-[104px]"
        aria-hidden="true"
      >
        <Image
          src="/images/roller-paint-green.png"
          alt=""
          width={400}
          height={400}
          className="h-auto w-full object-contain opacity-65"
        />
      </div>

      <Container className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:grid-cols-[1.1fr_0.9fr] xl:gap-12 2xl:gap-16">
        {/* Left Column: Section Header & Interactive Step Timeline */}
        <Reveal dir="up">
          <SectionHeader
            eyebrow="OUR SPECIALTY"
            title="Seven Layer Rooftop Waterproofing"
            text="A 7-layer system that seals leaks, bridges cracks and reflects heat. Applied in ~7 days with proper curing between coats."
            headingId="process-heading"
          />

          {/* Step 0 Surface Preparation Note */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-xs text-slate-600 shadow-xs">
            <span className="mt-0.5 shrink-0 rounded-md bg-blue px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white">
              Step 0
            </span>
            <p className="m-0 leading-relaxed">
              <strong className="font-semibold text-navy">
                Surface Preparation:
              </strong>{" "}
              The roof surface is ground with a diamond cup grinder to remove
              loose particles, fungus and dust. A clean, sound surface helps
              every layer bond properly.
            </p>
          </div>

          <div onMouseLeave={() => setIsInspecting(false)}>
            <StaggerContainer className="mt-6 flex flex-col gap-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isSelected = activeStep === index;

                return (
                  <StaggerItem
                    key={step.number}
                    className="group relative pl-12 max-[600px]:pl-9"
                  >
                    {/* Timeline connector down to next step */}
                    <span
                      className="pointer-events-none absolute -bottom-4 left-[9px] top-[62px] w-0.5 bg-slate-200 max-[600px]:top-[50px] last:hidden"
                      aria-hidden="true"
                    />

                    {/* Connector from node to card */}
                    <span
                      className={`pointer-events-none absolute left-5 top-[61px] h-0.5 w-7 transition-colors duration-200 max-[600px]:top-[49px] max-[600px]:w-4 ${
                        isSelected
                          ? "bg-blue"
                          : "bg-slate-200 group-hover:bg-blue/50"
                      }`}
                      aria-hidden="true"
                    />

                    {/* Timeline node */}
                    <span
                      className={`pointer-events-none absolute left-0 top-[52px] z-[1] grid size-5 place-items-center rounded-full bg-white ring-4 transition-colors duration-200 max-[600px]:top-10 ${
                        isSelected
                          ? "bg-blue ring-blue/15"
                          : "ring-mist group-hover:bg-blue/80"
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`size-2 rounded-full transition-colors duration-200 ${
                          isSelected
                            ? "bg-white"
                            : "bg-slate-400 group-hover:bg-white"
                        }`}
                      />
                    </span>

                    {/* Interactive Step Card */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        setActiveStep(index);
                        setIsInspecting(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveStep(index);
                          setIsInspecting(true);
                        }
                      }}
                      onMouseEnter={() => {
                        setActiveStep(index);
                        setIsInspecting(true);
                      }}
                      className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-[border-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-blue sm:gap-5 sm:p-5 lg:gap-4 lg:p-4 xl:gap-5 xl:p-5 ${
                        isSelected
                          ? "border-blue bg-white shadow-sm ring-1 ring-blue/15"
                          : "border-slate-200/80 bg-white shadow-xs hover:border-slate-300 hover:shadow-sm"
                      }`}
                    >
                      {/* Icon container */}
                      <div
                        className={`relative grid h-[60px] w-[60px] flex-none place-items-center rounded-xl transition-colors duration-200 sm:h-[68px] sm:w-[68px] lg:h-[64px] lg:w-[64px] xl:h-[72px] xl:w-[72px] ${
                          isSelected
                            ? "bg-blue text-white"
                            : "bg-slate-100 text-navy group-hover:bg-blue/10 group-hover:text-blue"
                        }`}
                      >
                        <Icon
                          size={28}
                          strokeWidth={1.5}
                          className="transition-colors duration-200"
                          aria-hidden="true"
                        />
                        <span
                          className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-blue text-[11px] font-semibold tabular-nums text-white ring-2 ring-white"
                          aria-hidden="true"
                        >
                          {step.number}
                        </span>
                      </div>

                      <div className="min-w-0 pt-px">
                        <div className="mb-1.5 flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold tabular-nums transition-colors ${
                              isSelected
                                ? "bg-blue/10 text-blue"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {step.coat}
                          </span>
                          {isSelected && (
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-blue">
                              <span className="size-1.5 rounded-full bg-blue" />
                              Inspecting layer
                            </span>
                          )}
                        </div>

                        <h3
                          className={`mb-1 text-[15px] font-semibold leading-snug transition-colors duration-200 ${
                            isSelected ? "text-blue" : "text-navy"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="m-0 text-[13px] leading-snug text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </Reveal>

        {/* Right Column: Interactive Stacked 7-Layer SVG Diagram & Inspector */}
        <Reveal dir="image" delay={0.15}>
          <div className="relative mx-auto w-full max-w-[620px]">
            {/* Active Layer Inspection Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStepData.number}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mb-3 grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-blue text-xs font-semibold tabular-nums text-white">
                    {activeStepData.number}
                  </span>
                  <div className="min-w-0">
                    <span className="block truncate text-xs font-semibold text-navy">
                      {activeStepData.badgeText}
                    </span>
                    <span className="block truncate text-[11px] text-slate-500">
                      {activeStepData.badgeDetail}
                    </span>
                  </div>
                </div>

                <span className="shrink-0 whitespace-nowrap rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium tabular-nums text-slate-600">
                  {activeStepData.coat}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Main Diagram Container (The Hero Moment) */}
            <div
              onMouseLeave={() => setIsInspecting(false)}
              className="relative w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm sm:rounded-[20px]"
            >
              {/* Quiet Diagram Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-3 py-2.5 sm:px-4">
                <span className="text-xs font-medium text-slate-500">
                  Interactive 7-layer cross-section
                </span>

                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
                  <span className="size-1.5 rounded-full bg-blue" />
                  <span className="text-[11px] font-medium text-navy">
                    Australian specification
                  </span>
                </div>
              </div>

              <SevenLayerDiagram
                activeStep={activeStep}
                isInspecting={isInspecting}
                onSelectStep={(idx) => {
                  setActiveStep(idx);
                  setIsInspecting(true);
                }}
                className="p-2 sm:p-3"
              />
            </div>

            {/* Why Choose the Seven Layer System */}
            <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
              <h4 className="mb-3 text-xs font-semibold text-navy">
                Why choose the Seven Layer System
              </h4>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {WHY_CHOOSE_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                  >
                    <CheckCircle2
                      size={16}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-blue"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
