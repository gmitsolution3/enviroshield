"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MousePointerClick } from "lucide-react";
import Container from "../../Container";
import DottedBackground from "../../DottedBackground";
import { Reveal } from "../../Reveal";
import { SectionHeader } from "../../SectionHeader";
import { SevenLayerDiagram, type StageProductCard } from "./SevenLayerDiagram";

interface WorkProcessSectionContentProps {
  stageProducts: StageProductCard[];
}

export default function WorkProcessSectionContent({
  stageProducts,
}: WorkProcessSectionContentProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isInspecting, setIsInspecting] = useState<boolean>(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const switchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelTimers = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (switchTimerRef.current) {
      clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }
  };

  const cancelSwitch = () => {
    if (switchTimerRef.current) {
      clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelTimers();
    closeTimerRef.current = setTimeout(() => {
      setIsInspecting(false);
    }, 180);
  };

  const handleHoverStep = (idx: number) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (!isInspecting) {
      setActiveStep(idx);
      setIsInspecting(true);
      return;
    }

    if (idx === activeStep) {
      cancelSwitch();
      return;
    }

    // Brief hover-intent delay when already inspecting so moving toward the open modal doesn't accidentally switch layers
    cancelSwitch();
    switchTimerRef.current = setTimeout(() => {
      setActiveStep(idx);
      setIsInspecting(true);
    }, 260);
  };

  const handleSelectStep = (idx: number) => {
    cancelTimers();
    setActiveStep(idx);
    setIsInspecting(true);
  };

  return (
    <section
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-mist py-16 md:py-20 lg:py-28"
    >
      <DottedBackground color="cyan" />

      {/* Subtle architectural paint roller accent */}
      <div
        className="pointer-events-none absolute -top-8 -left-10 z-0 w-[200px] origin-top-left max-[900px]:w-[150px] max-[600px]:w-[104px]"
        aria-hidden="true"
      >
        <Image
          src="/images/home/rollers/roller-paint-green.png"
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
            onMouseEnter={() => {
              if (closeTimerRef.current) {
                clearTimeout(closeTimerRef.current);
                closeTimerRef.current = null;
              }
            }}
            onMouseLeave={scheduleClose}
            className="relative mx-auto w-full overflow-hidden rounded-[20px] border border-line/90 bg-white p-3 shadow-[0_24px_64px_-24px_rgba(0,51,78,0.12)] sm:rounded-[24px] sm:p-8 lg:p-10"
          >
            {/* Subtle top bar: instruction on left, specification badge on right */}
            <div className="mb-3 flex flex-col items-start gap-2 sm:mb-1 sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-2 text-[13px] font-semibold leading-snug tracking-[-0.01em] text-navy/65 sm:text-[14px]">
                <MousePointerClick
                  size={15}
                  className="shrink-0 text-navy/60"
                  aria-hidden="true"
                />
                <span>
                  Hover or tap any coating layer to preview its product &amp;
                  click the card for full specs
                </span>
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-mist/50 px-3 py-1 text-[11px] font-semibold text-navy">
                <span className="size-1.5 rounded-full bg-blue" />
                Australian Specification
              </span>
            </div>

            <SevenLayerDiagram
              activeStep={activeStep}
              isInspecting={isInspecting}
              stageProducts={stageProducts}
              onHoverStep={handleHoverStep}
              onSelectStep={handleSelectStep}
              onModalEnter={() => {
                if (closeTimerRef.current) {
                  clearTimeout(closeTimerRef.current);
                  closeTimerRef.current = null;
                }
                cancelSwitch();
              }}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
