"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../Container";
import DottedBackground from "../DottedBackground";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";
import { SevenLayerDiagram, type StageProductCard } from "./SevenLayerDiagram";

interface WorkProcessSectionContentProps {
  stageProducts: StageProductCard[];
}

export default function WorkProcessSectionContent({
  stageProducts,
}: WorkProcessSectionContentProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isInspecting, setIsInspecting] = useState<boolean>(false);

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

      <Container className="relative z-10 flex flex-col gap-10">
        {/* Top Header */}
        <Reveal dir="up">
          <SectionHeader
            eyebrow="OUR SPECIALTY"
            title="Seven Layer Rooftop Waterproofing"
            align="center"
            headingId="process-heading"
          />
        </Reveal>

        {/* Full-Width Floating Architectural Canvas (size locked) */}
        <Reveal dir="image" delay={0.15}>
          <div
            onMouseLeave={() => setIsInspecting(false)}
            className="relative mx-auto w-full overflow-hidden rounded-[24px] border border-line/90 bg-white p-4 shadow-[0_24px_64px_-24px_rgba(0,51,78,0.12)] sm:p-8 lg:p-10"
          >
            {/* Subtle top-right specification badge */}
            <div className="mb-2 flex items-center justify-end gap-2 sm:mb-0">
              {isInspecting && (
                <button
                  type="button"
                  onClick={() => setIsInspecting(false)}
                  className="rounded-full border border-line bg-mist/60 px-3 py-1 text-[11px] font-medium text-navy transition-colors hover:bg-mist"
                >
                  Show all layers
                </button>
              )}
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-mist/50 px-3 py-1 text-[11px] font-semibold text-navy">
                <span className="size-1.5 rounded-full bg-blue" />
                Australian Specification
              </span>
            </div>

            <SevenLayerDiagram
              activeStep={activeStep}
              isInspecting={isInspecting}
              stageProducts={stageProducts}
              onSelectStep={(idx) => {
                setActiveStep(idx);
                setIsInspecting(true);
              }}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
