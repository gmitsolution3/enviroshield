export function SlideControls({
  count,
  index,
  onPrev,
  onNext,
  onGo,
}: {
  count: number;
  index: number;
  onPrev: () => void;
  onNext: () => void;
  onGo: (i: number) => void;
}) {
  if (count <= 1) return null;

  const arrowBtn =
    "flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow-[0_6px_16px_rgba(0,51,78,0.12)] transition-all duration-300 hover:scale-105 hover:bg-navy hover:text-white";

  return (
    <div className="mt-8 flex items-center justify-center gap-5">
      <button
        type="button"
        aria-label="Previous clients"
        onClick={onPrev}
        className={arrowBtn}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div
        className="flex items-center gap-2"
        role="tablist"
        aria-label="Client slides"
      >
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => onGo(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index
                ? "w-7 bg-[#016edc]"
                : "w-2 bg-navy/20 hover:bg-navy/40"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label="Next clients"
        onClick={onNext}
        className={arrowBtn}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
