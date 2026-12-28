"use client";

import Container from "@/components/Container";
import { ISlide } from "@/types";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import HeroBackground from "./HeroBackground";
import HeroMagnifier from "./HeroMagnifier";
import HeroSlideIndicators from "./HeroSlideIndicators";
import HeroSlideTextCard from "./HeroSlideTextCard";

interface HeroSliderContentProps {
  initialSlides: ISlide[];
}

export default function HeroSliderContent({
  initialSlides,
}: HeroSliderContentProps) {
  const [slides] = useState<ISlide[]>(initialSlides);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const reduce = useReducedMotion();

  const slide = slides[index] || slides[0];

  const go = (dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + slides.length) % slides.length);
  };

  // Autoplay timer (runs continuously every 4 seconds)
  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [slides.length]);

  // Keyboard navigation (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        go(-1);
      } else if (e.key === "ArrowRight") {
        go(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [slides.length]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 45) {
      go(deltaX < 0 ? 1 : -1);
    }
  };

  const isTextRight = slide.layout === "text-right";

  return (
    <section
      className="relative flex min-h-[500px] sm:min-h-[580px] md:min-h-[640px] lg:min-h-[min(calc(100svh-124px),820px)] items-end lg:items-center overflow-hidden bg-[#001726]"
      aria-label="EnviroShield Architectural Showcase"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <HeroBackground
        slide={slide}
        index={index}
        direction={direction}
        reduce={reduce}
      />

      <Container className="relative z-10 w-full pt-16 pb-20 sm:pt-20 sm:pb-24 lg:py-12 xl:py-16 2xl:py-[80px] 2xl:pb-[90px] text-white">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <HeroSlideTextCard
            slide={slide}
            slideIndex={index}
            isTextRight={isTextRight}
            reduce={reduce}
          />

          {slide.magnifier && (
            <HeroMagnifier
              slideId={slide.id}
              magnifier={slide.magnifier}
              isTextRight={isTextRight}
            />
          )}
        </div>
      </Container>

      <HeroSlideIndicators
        total={slides.length}
        activeIndex={index}
        onSelect={(i) => {
          setDirection(i > index ? 1 : -1);
          setIndex(i);
        }}
      />
    </section>
  );
}
