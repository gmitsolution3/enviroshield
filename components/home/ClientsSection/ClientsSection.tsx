"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Container from "../../Container";
import DottedBackground from "../../DottedBackground";
import { SectionHeader } from "../../SectionHeader";
import { StaggerContainer } from "../../animations/reveal";
import { CentralHexagon } from "./CentralHexagon";
import {
  AUTOPLAY_MS,
  CLIENTS,
  chunk,
  GEOMETRY_VARS,
  OUT_MS,
  PER_SIDE,
  PER_SLIDE,
  type Phase,
} from "./clients.data";
import { ClusterPage, MobilePage } from "./HoneycombClusters";
import { SlideControls } from "./SlideControls";

export default function ClientsSection() {
  const slides = useMemo(() => chunk(CLIENTS, PER_SLIDE), []);
  const count = slides.length;

  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("hidden");
  const [paused, setPaused] = useState(false);

  const indexRef = useRef(0);
  const busyRef = useRef(false);
  const timers = useRef<number[]>([]);
  const touchX = useRef<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const left = slides[index].slice(0, PER_SIDE);
  const right = slides[index].slice(PER_SIDE);

  /* Play the entrance once, when the grid scrolls into view */
  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setPhase("in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase((p) => (p === "hidden" ? "in" : p));
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Change slide: hexagons leave → swap → hexagons pop in */
  const goTo = useCallback((target: number) => {
    if (busyRef.current || target === indexRef.current) return;
    busyRef.current = true;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setPhase("out");

    const t1 = window.setTimeout(
      () => {
        indexRef.current = target;
        setIndex(target);
        setPhase("in");

        const t2 = window.setTimeout(() => {
          busyRef.current = false;
        }, 1100);
        timers.current.push(t2);
      },
      reduced ? 0 : OUT_MS,
    );
    timers.current.push(t1);
  }, []);

  const next = useCallback(
    () => goTo((indexRef.current + 1) % count),
    [goTo, count],
  );
  const prev = useCallback(
    () => goTo((indexRef.current - 1 + count) % count),
    [goTo, count],
  );

  /* Autoplay */
  useEffect(() => {
    if (count <= 1 || !AUTOPLAY_MS || paused) return;
    const id = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [count, paused, next]);

  /* Clear pending timers on unmount */
  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const swipeHandlers = {
    onTouchStart: (e: React.TouchEvent) => {
      touchX.current = e.touches[0].clientX;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      touchX.current = null;
      if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    },
  };

  return (
    <section
      aria-labelledby="clients-heading"
      className="relative overflow-hidden bg-mist py-[112px] max-[900px]:py-20 max-[600px]:py-14"
    >
      {/* Hexagon enter / leave animations */}
      <style>{`
        @keyframes hex-in {
          0%   { opacity: 0; transform: translateY(26px) scale(.45) rotate(-14deg); }
          60%  { opacity: 1; }
          100% { opacity: 1; transform: none; }
        }
        @keyframes hex-out {
          0%   { opacity: 1; transform: none; }
          100% { opacity: 0; transform: translateY(-14px) scale(.55) rotate(12deg); }
        }
        .hex-hidden { opacity: 0; }
        .hex-in  { animation: hex-in .75s cubic-bezier(.34,1.56,.64,1) var(--di, 0s) backwards; }
        .hex-out { animation: hex-out .34s cubic-bezier(.5,0,.75,0) var(--do, 0s) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .hex-in, .hex-out { animation: none; }
          .hex-out { opacity: 0; }
        }
      `}</style>

      <DottedBackground color="multi" />

      <Container>
        <div className="relative">
          <SectionHeader
            align="center"
            eyebrow="OUR CLIENTS"
            title="Trusted by industry leaders"
            text="Delivering world-class waterproofing, industrial coatings, and protective systems to the most demanding commercial and industrial projects across Bangladesh and Australia."
            headingId="clients-heading"
          />

          <div
            ref={gridRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            {...swipeHandlers}
          >
            {/* Desktop / tablet: cluster · fixed centre · cluster */}
            <div
              className="mt-12 hidden md:block lg:mt-14 lg:-mx-8 xl:-mx-20 md:[--hw:62px] min-[901px]:[--hw:74px] lg:[--hw:90px] xl:[--hw:114px]"
              style={GEOMETRY_VARS}
            >
              <StaggerContainer className="flex items-center justify-center gap-[calc(var(--hw)*0.4)]">
                <ClusterPage
                  key={`l-${index}`}
                  items={left}
                  side="left"
                  phase={phase}
                />
                <CentralHexagon />
                <ClusterPage
                  key={`r-${index}`}
                  items={right}
                  side="right"
                  phase={phase}
                />
              </StaggerContainer>
            </div>

            {/* Mobile: centre on top, then the honeycomb */}
            <div
              className="mt-10 flex flex-col items-center gap-8 md:hidden [--hw:92px] max-[400px]:[--hw:74px]"
              style={GEOMETRY_VARS}
            >
              <StaggerContainer className="flex flex-col items-center gap-8">
                <CentralHexagon />
                <MobilePage
                  key={`m-${index}`}
                  items={slides[index]}
                  phase={phase}
                />
              </StaggerContainer>
            </div>

            <SlideControls
              count={count}
              index={index}
              onPrev={prev}
              onNext={next}
              onGo={goTo}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
