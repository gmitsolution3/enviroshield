"use client";

interface HeroSlideIndicatorsProps {
  total: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

/** Bottom slide indicator bars for the hero slider. */
export default function HeroSlideIndicators({
  total,
  activeIndex,
  onSelect,
}: HeroSlideIndicatorsProps) {
  return (
    <div className="absolute z-[2] flex gap-[9px] left-4 sm:left-6 lg:left-1/2 bottom-4 sm:bottom-6 lg:bottom-[44px] -translate-x-0 lg:-translate-x-1/2">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          className={`h-[4px] w-[22px] sm:w-[28px] lg:w-[34px] rounded-[3px] transition-all duration-300 ${
            i === activeIndex ? "!bg-white" : "!bg-[rgba(255,255,255,0.36)]"
          }`}
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === activeIndex ? "true" : undefined}
          onClick={() => onSelect(i)}
        />
      ))}
    </div>
  );
}
