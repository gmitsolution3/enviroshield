"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Layers, Paintbrush, ShieldCheck, Sun } from "lucide-react";
import { StaggerContainer, StaggerItem } from "../animations/reveal";
import Container from "../Container";
import DottedBackground from "../DottedBackground";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";
import { SevenLayerDiagram } from "./SevenLayerDiagram";

const steps = [
  {
    number: "01",
    coat: "Layer 1",
    title: "LatexShield — Waterproof Primer Coat",
    description:
      "Penetrates concrete, improves adhesion & builds the first waterproof barrier.",
    icon: Layers,
    badgeText: "Layer 01 • LatexShield (150–200 µm DFT)",
    badgeDetail:
      "Penetrates concrete, improves adhesion & builds the first waterproof barrier",
  },
  {
    number: "02",
    coat: "Layers 2 & 3",
    title: "BondShield + 5% LatexShield — Smoothing & Levelling Coats",
    description:
      "Fills pores and minor cracks, levels the surface & creates an even base.",
    icon: Paintbrush,
    badgeText:
      "Layers 02–03 • BondShield + 5% LatexShield (2,000–2,500 µm DFT)",
    badgeDetail:
      "Fills pores and minor cracks, levels the surface & creates an even base",
  },
  {
    number: "03",
    coat: "Layers 4 & 5",
    title: "GumShield / AquaShield Basecoat — High-Elastic Membrane",
    description:
      "200% elastic joint-free membrane that bridges micro-cracks and accommodates thermal movement.",
    icon: ShieldCheck,
    badgeText: "Layers 04–05 • GumShield / AquaShield (200–300 µm DFT)",
    badgeDetail: "200% Elastic Joint-Free Membrane",
  },
  {
    number: "04",
    coat: "Layers 6 & 7",
    title: "PU AquaShield — Solar-Reflective Top Coats",
    description:
      "Solar-reflective, UV & algae-resistant watertight finish for durable, walkable roof protection.",
    icon: Sun,
    badgeText: "Layers 06–07 • PU AquaShield (200–250 µm DFT)",
    badgeDetail: "Solar-Reflective, UV & Algae-Resistant Watertight Finish",
  },
];

export default function WorkProcessSection() {
  const reduce = useReducedMotion();
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isInspecting, setIsInspecting] = useState<boolean>(false);

  const activeStepData = useMemo(
    () => steps[activeStep] ?? steps[0],
    [activeStep],
  );

  return (
    <section
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-mist py-[112px] max-[900px]:py-20 max-[600px]:py-16"
    >
      <DottedBackground />

      {/* Decorative paint roller at top-left */}
      <motion.div
        className="pointer-events-none absolute -top-8 -left-10 z-0 w-[220px] origin-top-left drop-shadow-[0_16px_28px_rgba(26,47,110,0.12)] max-[900px]:w-[160px] max-[600px]:w-[110px]"
        aria-hidden="true"
        animate={
          reduce
            ? undefined
            : {
                y: [0, -14, 0],
                rotate: [0, 3, 0],
              }
        }
        transition={{
          duration: 6,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <Image
          src="/images/roller-paint-green.png"
          alt=""
          width={400}
          height={400}
          className="h-auto w-full object-contain opacity-75"
        />
      </motion.div>

      <Container className="relative z-10 grid grid-cols-[1.1fr_0.9fr] items-center gap-[70px] max-[1100px]:gap-[50px] max-[900px]:grid-cols-1">
        {/* Left Column: Section Header & Interactive Step Timeline */}
        <Reveal dir="up">
          <SectionHeader
            eyebrow="OUR SPECIALTY"
            title="Enviro Supreme 7-Layer Roof Waterproofing System"
            text="A multi-layer waterproofing system engineered to seal, strengthen, protect, and extend the life of your roof with advanced surface preparation, flexible waterproofing, and durable protective coatings."
            headingId="process-heading"
          />

          {/* Compact Step 0 Surface Preparation Note */}
          <div className="mt-7 flex items-start gap-2.5 rounded-xl border border-blue/15 bg-white/80 px-4 py-2.5 text-xs text-slate-600 shadow-xs">
            <span className="mt-0.5 shrink-0 rounded-md bg-navy px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-paste">
              Step 0
            </span>
            <p className="m-0 leading-relaxed">
              <strong className="font-bold text-navy">
                Surface Preparation:
              </strong>{" "}
              Diamond cup grinding removes loose particles, fungus, and dust.
            </p>
          </div>

          <div onMouseLeave={() => setIsInspecting(false)}>
            <StaggerContainer className="mt-6 flex flex-col gap-[18px]">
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
                      className="pointer-events-none absolute -bottom-[18px] left-[9px] top-[63px] w-0.5 bg-blue/20 max-[600px]:top-[50px] last:hidden"
                      aria-hidden="true"
                    />

                    {/* Connector from node to card */}
                    <span
                      className={`pointer-events-none absolute left-5 top-[62px] h-0.5 w-7 transition-all duration-300 max-[600px]:top-[49px] max-[600px]:w-4 ${
                        isSelected
                          ? "w-8 bg-blue"
                          : "bg-blue/30 group-hover:bg-blue"
                      }`}
                      aria-hidden="true"
                    />

                    {/* Timeline node */}
                    <span
                      className={`pointer-events-none absolute left-0 top-[53px] z-[1] grid size-5 place-items-center rounded-full bg-white ring-4 transition-all duration-300 max-[600px]:top-10 ${
                        isSelected
                          ? "bg-blue ring-blue/20"
                          : "ring-mist group-hover:bg-blue"
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`size-2 rounded-full transition-colors duration-300 ${
                          isSelected
                            ? "bg-white"
                            : "bg-blue group-hover:bg-white"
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
                      className={`flex cursor-pointer items-start gap-6 rounded-2xl border p-5 shadow-sm transition-all duration-300 max-[600px]:gap-4 max-[600px]:p-4 ${
                        isSelected
                          ? "scale-[1.01] border-blue bg-white shadow-[0_16px_36px_rgba(1,110,220,0.15)] ring-2 ring-blue/10"
                          : "border-slate-200/80 bg-white hover:-translate-y-0.5 hover:border-blue/30 hover:shadow-md"
                      }`}
                    >
                      {/* Icon container */}
                      <div
                        className={`relative grid h-[80px] w-[80px] flex-none place-items-center rounded-2xl transition-all duration-300 max-[600px]:h-[64px] max-[600px]:w-[64px] ${
                          isSelected
                            ? "bg-blue text-white shadow-md shadow-blue/25"
                            : "bg-blue/10 text-blue group-hover:bg-blue group-hover:text-white"
                        }`}
                      >
                        <Icon
                          size={36}
                          strokeWidth={1.5}
                          className="transition-colors duration-300 max-[600px]:size-7"
                          aria-hidden="true"
                        />
                        <span
                          className="absolute -top-2 -right-2 grid h-7 w-7 place-items-center rounded-full bg-navy text-[11px] font-extrabold text-paste shadow-md transition-all duration-300 max-[600px]:h-6 max-[600px]:w-6 max-[600px]:text-[10px]"
                          aria-hidden="true"
                        >
                          {step.number}
                        </span>
                      </div>

                      <div className="pt-px">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`mb-1.5 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider transition-colors ${
                              isSelected
                                ? "bg-blue text-white"
                                : "bg-blue/10 text-blue"
                            }`}
                          >
                            {step.coat}
                          </span>
                          {isSelected && (
                            <span className="mb-1.5 inline-flex items-center gap-1 text-[11px] font-extrabold text-blue">
                              <span className="size-1.5 animate-ping rounded-full bg-blue" />
                              Inspecting Layer
                            </span>
                          )}
                        </div>

                        <h3
                          className={`mb-2 text-[18px] font-bold leading-snug transition-colors duration-300 max-[600px]:text-[16px] ${
                            isSelected
                              ? "text-blue"
                              : "text-navy group-hover:text-blue"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="m-0 text-[14px] leading-relaxed text-slate-600">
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
        <Reveal dir="image" delay={0.2}>
          <div className="relative mx-auto w-full max-w-[620px]">
            {/* Floating Top Indicator: Active Layer Inspection Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStepData.number}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue/20 bg-white/95 px-4 py-2.5 shadow-md backdrop-blur-md"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-blue text-xs font-black text-white">
                    {activeStepData.number}
                  </span>
                  <div>
                    <span className="block text-xs font-black text-navy">
                      {activeStepData.badgeText}
                    </span>
                    <span className="block text-[10px] font-bold text-blue">
                      {activeStepData.badgeDetail}
                    </span>
                  </div>
                </div>

                <span className="rounded-full bg-blue/10 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-blue">
                  {activeStepData.coat}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Main Diagram Container */}
            <div
              onMouseLeave={() => setIsInspecting(false)}
              className="group relative w-full overflow-hidden rounded-[24px] border-[6px] border-white bg-white shadow-[0_20px_50px_rgba(0,51,78,0.14)] ring-1 ring-navy/[0.06] transition-all duration-500 hover:shadow-[0_28px_64px_rgba(0,51,78,0.22)]"
            >
              {/* Subtle Diagram Card Header */}
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Interactive 7-Layer Cross-Section
                </span>

                <div className="flex items-center gap-2 rounded-full border border-blue/15 bg-mist/70 px-2.5 py-1">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-blue" />
                  </span>
                  <span className="text-[10px] font-black tracking-wider text-navy uppercase">
                    Australian Specification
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

            {/* Viewport-Triggered Engineering Badges */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: "easeOut" }}
              className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 min-[901px]:grid-cols-1 xl:grid-cols-3"
            >
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm transition-all hover:border-blue/30 hover:shadow-md">
                <ShieldCheck size={18} className="shrink-0 text-blue" />
                <div className="min-w-0">
                  <span className="block truncate text-[11px] font-extrabold text-navy">
                    200% Elastic
                  </span>
                  <span className="block truncate text-[9px] font-medium text-slate-500">
                    Bridges Roof Cracks
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm transition-all hover:border-blue/30 hover:shadow-md">
                <Layers size={18} className="shrink-0 text-blue" />
                <div className="min-w-0">
                  <span className="block truncate text-[11px] font-extrabold text-navy">
                    7-Layer Monolithic
                  </span>
                  <span className="block truncate text-[9px] font-medium text-slate-500">
                    Cured Over ~7 Days
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm transition-all hover:border-blue/30 hover:shadow-md">
                <Sun size={18} className="shrink-0 text-blue" />
                <div className="min-w-0">
                  <span className="block truncate text-[11px] font-extrabold text-navy">
                    Heat & UV Proof
                  </span>
                  <span className="block truncate text-[9px] font-medium text-slate-500">
                    Solar Cool Roof Finish
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
