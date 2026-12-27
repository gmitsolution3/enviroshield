"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export interface SevenLayerDiagramProps {
  /** Currently active step index (0 = Layer 1, 1 = Layers 2–3, 2 = Layers 4–5, 3 = Layers 6–7) */
  activeStep: number;
  /** When true, highlights activeStep and softly dims the other stages */
  isInspecting?: boolean;
  /** Fired when a user clicks or hovers a coating stage inside the SVG */
  onSelectStep?: (stepIndex: number) => void;
  /** Optional wrapper classes */
  className?: string;
}

const DROP_OFFSET = -125;
const STAGE_STAGGER_SEC = 0.28;

export function SevenLayerDiagram({
  activeStep,
  isInspecting = false,
  onSelectStep,
  className = "",
}: SevenLayerDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  // Triggers every time the diagram enters/leaves the viewport (infinite re-play)
  const isInView = useInView(containerRef, { once: false, amount: 0.35 });

  const isVisible = Boolean(prefersReducedMotion || isInView);

  const getStageMotionProps = (stageIndex: number) => {
    const isHighlighted = isInspecting && activeStep === stageIndex;
    const isDimmed = isInspecting && activeStep !== stageIndex;

    return {
      initial: prefersReducedMotion
        ? { y: 0, opacity: 1 }
        : { y: DROP_OFFSET, opacity: 0 },
      animate: isVisible
        ? {
            y: isHighlighted ? -6 : 0,
            opacity: isDimmed ? 0.52 : 1,
          }
        : {
            y: DROP_OFFSET,
            opacity: 0,
          },
      transition: prefersReducedMotion
        ? { duration: 0 }
        : isVisible
          ? {
              y: {
                type: "spring" as const,
                stiffness: 170,
                damping: 22,
                mass: 0.9,
                delay: isInspecting ? 0 : stageIndex * STAGE_STAGGER_SEC,
              },
              opacity: {
                duration: 0.32,
                ease: "easeOut" as const,
                delay: isInspecting ? 0 : stageIndex * STAGE_STAGGER_SEC,
              },
            }
          : { duration: 0.12 },
      style: {
        cursor: onSelectStep ? "pointer" : "default",
        filter: isHighlighted
          ? "drop-shadow(0 10px 18px rgba(11, 102, 195, 0.28))"
          : "none",
      },
      onClick: () => onSelectStep?.(stageIndex),
      onMouseEnter: () => onSelectStep?.(stageIndex),
    };
  };

  return (
    <div
      ref={containerRef}
      className={`w-full overflow-x-auto [scrollbar-width:thin] ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 920 560"
        className="block h-auto w-full min-w-[480px] select-none sm:min-w-0"
        role="img"
        aria-label="Enviro Supreme 7-Layer Roof Waterproofing Cross-Section Diagram"
      >
        <defs>
          <filter id="es7l-concreteNoise" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves={3}
              seed={7}
              result="noise"
            />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feComponentTransfer in="grayNoise" result="softNoise">
              <feFuncA type="linear" slope={0.22} />
            </feComponentTransfer>
            <feBlend in="SourceGraphic" in2="softNoise" mode="multiply" />
          </filter>

          <linearGradient id="es7l-concreteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a2a6ab" />
            <stop offset="100%" stopColor="#858a90" />
          </linearGradient>

          <linearGradient id="es7l-l1Front" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#92887d" />
            <stop offset="100%" stopColor="#7c7369" />
          </linearGradient>

          <linearGradient id="es7l-l2Front" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#bcbfc4" />
            <stop offset="100%" stopColor="#a8acb2" />
          </linearGradient>

          <linearGradient id="es7l-l3Front" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8e887f" />
            <stop offset="100%" stopColor="#79736b" />
          </linearGradient>

          <linearGradient id="es7l-l4Front" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3fafe" />
            <stop offset="100%" stopColor="#e3f3fc" />
          </linearGradient>

          <linearGradient id="es7l-l5Front" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#eef8fe" />
            <stop offset="100%" stopColor="#dbeefb" />
          </linearGradient>

          <linearGradient id="es7l-l6Front" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#aec5d9" />
            <stop offset="100%" stopColor="#9ab4cb" />
          </linearGradient>

          <linearGradient id="es7l-l7Front" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b8cce0" />
            <stop offset="100%" stopColor="#a2bad0" />
          </linearGradient>

          <marker
            id="es7l-arrowPink"
            viewBox="0 0 10 10"
            refX={7}
            refY={5}
            markerWidth={5.5}
            markerHeight={5.5}
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#db1f6e" />
          </marker>
        </defs>

        {/* STEP 0: Concrete Roof Base (always anchored) */}
        <g id="stage-0-base">
          <rect
            x={24}
            y={362}
            width={736}
            height={162}
            rx={2}
            fill="url(#es7l-concreteGrad)"
            filter="url(#es7l-concreteNoise)"
          />
          <line x1={24} y1={362} x2={760} y2={362} stroke="#73787e" strokeWidth={1} opacity={0.5} />

          <text x={82} y={332} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1e293b">
            After Grinding &amp; Cleaning
          </text>
          <text x={82} y={347} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1e293b">
            The Roof Top
          </text>

          <text x={774} y={502} fontSize={11} fontWeight={700} fill="#334155">
            Step 0 • Roof Base
          </text>
          <text x={774} y={517} fontSize={10.5} fontWeight={500} fill="#64748b">
            Diamond-Ground
          </text>
        </g>

        {/* STAGE 1: Layer 1 — LatexShield */}
        <motion.g id="stage-1-latexshield" {...getStageMotionProps(0)}>
          <polygon
            points="138,368 160,342 236,342 236,454 760,454 760,486 138,486"
            fill="#a69f98"
          />
          <rect x={160} y={342} width={76} height={112} fill="url(#es7l-l1Front)" />
          <line x1={160} y1={342} x2={160} y2={454} stroke="#ffffff" strokeWidth={0.8} opacity={0.25} />

          <text x={774} y={468} fontSize={11} fontWeight={700} fill="#1e293b">
            1st Layer
          </text>
          <text x={774} y={482} fontSize={10.5} fontWeight={600} fill="#0b66c3">
            150–200 µm DFT
          </text>

          <path
            d="M 182,334 Q 198,312 192,286"
            fill="none"
            stroke="#db1f6e"
            strokeWidth={2.2}
            markerEnd="url(#es7l-arrowPink)"
          />
          <text x={150} y={232} textAnchor="middle" fontSize={15} fontWeight={800}>
            <tspan fill="#0b66c3">Latex</tspan>
            <tspan fill="#e11d48">S</tspan>
            <tspan fill="#0b66c3">hield</tspan>
          </text>
          <text x={150} y={247} textAnchor="middle" fontSize={10} fontWeight={600} fill="#475569">
            Waterproof Primer Coat
          </text>
          <text x={150} y={262} textAnchor="middle" fontSize={10} fill="#64748b">
            • Penetrates concrete
          </text>
          <text x={150} y={275} textAnchor="middle" fontSize={10} fill="#64748b">
            • Improves adhesion
          </text>
        </motion.g>

        {/* STAGE 2: Layers 2 & 3 — BondShield + 5% LatexShield */}
        <motion.g id="stage-2-bondshield" {...getStageMotionProps(1)}>
          <g id="layer-2">
            <polygon
              points="214,332 236,306 312,306 312,414 760,414 760,454 214,454"
              fill="#d4d5d7"
            />
            <rect x={236} y={306} width={76} height={108} fill="url(#es7l-l2Front)" />
            <line x1={236} y1={306} x2={236} y2={414} stroke="#ffffff" strokeWidth={0.8} opacity={0.35} />
          </g>

          <g id="layer-3">
            <polygon
              points="290,296 312,270 388,270 388,376 760,376 760,414 290,414"
              fill="#bbb6af"
            />
            <rect x={312} y={270} width={76} height={106} fill="url(#es7l-l3Front)" />
            <line x1={312} y1={270} x2={312} y2={376} stroke="#ffffff" strokeWidth={0.8} opacity={0.25} />
          </g>

          <line
            x1={766}
            y1={382}
            x2={766}
            y2={448}
            stroke="#94a3b8"
            strokeWidth={1.4}
            strokeLinecap="round"
          />
          <text x={774} y={408} fontSize={11} fontWeight={700} fill="#1e293b">
            2nd &amp; 3rd Layers
          </text>
          <text x={774} y={423} fontSize={10.5} fontWeight={600} fill="#0b66c3">
            2,000–2,500 µm DFT
          </text>

          <path
            d="M 272,298 Q 260,268 276,242"
            fill="none"
            stroke="#db1f6e"
            strokeWidth={2.2}
            markerEnd="url(#es7l-arrowPink)"
          />
          <path
            d="M 346,262 Q 354,248 346,236"
            fill="none"
            stroke="#db1f6e"
            strokeWidth={1.8}
            markerEnd="url(#es7l-arrowPink)"
          />
          <text x={292} y={170} textAnchor="middle" fontSize={15} fontWeight={800}>
            <tspan fill="#0b66c3">Bond</tspan>
            <tspan fill="#e11d48">S</tspan>
            <tspan fill="#0b66c3">hield</tspan>
          </text>
          <text x={292} y={185} textAnchor="middle" fontSize={10} fontWeight={600} fill="#475569">
            + 5% LatexShield
          </text>
          <text x={292} y={200} textAnchor="middle" fontSize={10} fill="#64748b">
            • Fills pores &amp; minor cracks
          </text>
          <text x={292} y={213} textAnchor="middle" fontSize={10} fill="#64748b">
            • Levels &amp; smooths base
          </text>
        </motion.g>

        {/* STAGE 3: Layers 4 & 5 — GumShield / AquaShield Basecoat */}
        <motion.g id="stage-3-gumshield" {...getStageMotionProps(2)}>
          <g id="layer-4">
            <polygon
              points="366,262 388,236 464,236 464,342 760,342 760,376 366,376"
              fill="#d3eefb"
            />
            <rect x={388} y={236} width={76} height={106} fill="url(#es7l-l4Front)" />
            <line x1={388} y1={236} x2={388} y2={342} stroke="#93c5fd" strokeWidth={0.8} opacity={0.5} />
          </g>

          <g id="layer-5">
            <polygon
              points="442,228 464,202 540,202 540,308 760,308 760,342 442,342"
              fill="#cde9fb"
            />
            <rect x={464} y={202} width={76} height={106} fill="url(#es7l-l5Front)" />
            <line x1={464} y1={202} x2={464} y2={308} stroke="#93c5fd" strokeWidth={0.8} opacity={0.5} />
          </g>

          <line
            x1={766}
            y1={314}
            x2={766}
            y2={370}
            stroke="#7dd3fc"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <text x={774} y={338} fontSize={11} fontWeight={700} fill="#1e293b">
            4th &amp; 5th Layers
          </text>
          <text x={774} y={353} fontSize={10.5} fontWeight={600} fill="#0b66c3">
            200–300 µm DFT
          </text>

          <path
            d="M 426,228 Q 414,200 432,174"
            fill="none"
            stroke="#db1f6e"
            strokeWidth={2.2}
            markerEnd="url(#es7l-arrowPink)"
          />
          <path
            d="M 502,194 Q 508,180 500,170"
            fill="none"
            stroke="#db1f6e"
            strokeWidth={1.8}
            markerEnd="url(#es7l-arrowPink)"
          />
          <text x={454} y={102} textAnchor="middle" fontSize={15} fontWeight={800}>
            <tspan fill="#0b66c3">Gum</tspan>
            <tspan fill="#e11d48">S</tspan>
            <tspan fill="#0b66c3">hield</tspan>
          </text>
          <text x={454} y={117} textAnchor="middle" fontSize={10} fontWeight={600} fill="#475569">
            / AquaShield Basecoat
          </text>
          <text x={454} y={132} textAnchor="middle" fontSize={10} fill="#64748b">
            • 200% high-elastic elongation
          </text>
          <text x={454} y={145} textAnchor="middle" fontSize={10} fill="#64748b">
            • Flexes with thermal movement
          </text>
        </motion.g>

        {/* STAGE 4: Layers 6 & 7 — PU AquaShield */}
        <motion.g id="stage-4-pu-aquashield" {...getStageMotionProps(3)}>
          <g id="layer-6">
            <polygon
              points="518,196 540,170 616,170 616,276 760,276 760,308 518,308"
              fill="#ccd8e3"
            />
            <rect x={540} y={170} width={76} height={106} fill="url(#es7l-l6Front)" />
            <line x1={540} y1={170} x2={540} y2={276} stroke="#ffffff" strokeWidth={0.8} opacity={0.35} />
          </g>

          <g id="layer-7">
            <polygon
              points="594,164 616,138 760,138 760,276 594,276"
              fill="#d5e1eb"
            />
            <rect x={616} y={138} width={144} height={106} fill="url(#es7l-l7Front)" />
            <line x1={616} y1={138} x2={616} y2={244} stroke="#ffffff" strokeWidth={0.8} opacity={0.4} />
          </g>

          <line
            x1={766}
            y1={248}
            x2={766}
            y2={302}
            stroke="#64748b"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <text x={774} y={272} fontSize={11} fontWeight={700} fill="#1e293b">
            6th &amp; 7th Layers
          </text>
          <text x={774} y={287} fontSize={10.5} fontWeight={600} fill="#0b66c3">
            200–250 µm DFT
          </text>

          <path
            d="M 578,162 Q 568,136 588,112"
            fill="none"
            stroke="#db1f6e"
            strokeWidth={2.2}
            markerEnd="url(#es7l-arrowPink)"
          />
          <path
            d="M 678,130 Q 684,116 676,106"
            fill="none"
            stroke="#db1f6e"
            strokeWidth={1.8}
            markerEnd="url(#es7l-arrowPink)"
          />
          <text x={668} y={38} textAnchor="middle" fontSize={15} fontWeight={800}>
            <tspan fill="#0b66c3">PU Aqua</tspan>
            <tspan fill="#e11d48">S</tspan>
            <tspan fill="#0b66c3">hield</tspan>
          </text>
          <text x={668} y={53} textAnchor="middle" fontSize={10} fontWeight={600} fill="#475569">
            Solar-Reflective Top Coats
          </text>
          <text x={668} y={68} textAnchor="middle" fontSize={10} fill="#64748b">
            • Lowers roof heat &amp; UV resistant
          </text>
          <text x={668} y={81} textAnchor="middle" fontSize={10} fill="#64748b">
            • 100% waterproof, anti-algae &amp; fungi
          </text>
        </motion.g>
      </svg>
    </div>
  );
}