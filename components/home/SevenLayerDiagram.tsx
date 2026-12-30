"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

export interface StageProductCard {
  stageIndex: number;
  layerLabel: string;
  name: string;
  shortDescription: string;
  dft: string;
  href: string;
  imageUrl?: string;
}

export interface SevenLayerDiagramProps {
  /** Currently active step index (0 = Layer 1, 1 = Layers 2–3, 2 = Layers 4–5, 3 = Layers 6–7) */
  activeStep: number;
  /** When true, highlights activeStep and shows the animated leader line + product modal */
  isInspecting?: boolean;
  /** Fired when a user hovers a coating stage inside the SVG */
  onHoverStep?: (stepIndex: number) => void;
  /** Fired when a user clicks a coating stage inside the SVG */
  onSelectStep?: (stepIndex: number) => void;
  /** Fired when the cursor enters the floating product modal */
  onModalEnter?: () => void;
  /** Product data mapped to each of the 4 coating stages */
  stageProducts?: StageProductCard[];
  /** Optional wrapper classes */
  className?: string;
}

const DROP_OFFSET = -125;
const STAGE_STAGGER_SEC = 0.28;

interface CalloutGeometry {
  dotX: number;
  dotY: number;
  path: string;
  side: "right" | "left";
  modalStyle: {
    left?: string;
    right?: string;
    top: string;
  };
}

interface StageTheme {
  hex: string;
  cardBorder: string;
  badge: string;
  linkText: string;
  titleHover: string;
}

const STAGE_THEMES: Record<number, StageTheme> = {
  0: {
    hex: "#f78d1e",
    cardBorder:
      "border-paint-orange/40 hover:border-paint-orange hover:shadow-[0_22px_48px_-10px_rgba(247,141,30,0.32)]",
    badge: "bg-paint-orange/12 text-paint-orange",
    linkText: "text-paint-orange",
    titleHover: "group-hover:text-paint-orange",
  },
  1: {
    hex: "#ad208e",
    cardBorder:
      "border-paint-purple/40 hover:border-paint-purple hover:shadow-[0_22px_48px_-10px_rgba(173,32,142,0.32)]",
    badge: "bg-paint-purple/12 text-paint-purple",
    linkText: "text-paint-purple",
    titleHover: "group-hover:text-paint-purple",
  },
  2: {
    hex: "#00a7a3",
    cardBorder:
      "border-paint-cyan/40 hover:border-paint-cyan hover:shadow-[0_22px_48px_-10px_rgba(0,167,163,0.32)]",
    badge: "bg-paint-cyan/12 text-paint-cyan",
    linkText: "text-paint-cyan",
    titleHover: "group-hover:text-paint-cyan",
  },
  3: {
    hex: "#5eae59",
    cardBorder:
      "border-paint-green/40 hover:border-paint-green hover:shadow-[0_22px_48px_-10px_rgba(94,174,89,0.32)]",
    badge: "bg-paint-green/12 text-paint-green",
    linkText: "text-paint-green",
    titleHover: "group-hover:text-paint-green",
  },
};

const CALLOUT_GEOMETRY: Record<number, CalloutGeometry> = {
  0: {
    dotX: 198,
    dotY: 398,
    path: "M 198 398 L 320 398 L 370 336 L 420 336",
    side: "right",
    modalStyle: { left: "45.65%", top: "60%" },
  },
  1: {
    dotX: 278,
    dotY: 358,
    path: "M 278 358 L 365 358 L 415 308 L 460 308",
    side: "right",
    modalStyle: { left: "50%", top: "55%" },
  },
  2: {
    dotX: 430,
    dotY: 286,
    path: "M 430 286 L 350 286 L 305 355 L 270 355",
    side: "left",
    modalStyle: { right: "70.65%", top: "63.4%" },
  },
  3: {
    dotX: 668,
    dotY: 192,
    path: "M 668 192 L 545 192 L 490 278 L 445 278",
    side: "left",
    modalStyle: { right: "51.63%", top: "49.6%" },
  },
};

export function SevenLayerDiagram({
  activeStep,
  isInspecting = false,
  onHoverStep,
  onSelectStep,
  onModalEnter,
  stageProducts = [],
  className = "",
}: SevenLayerDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  // Triggers every time the diagram enters/leaves the viewport (infinite re-play)
  const isInView = useInView(containerRef, { once: false, amount: 0.35 });

  const isVisible = Boolean(prefersReducedMotion || isInView);

  const activeCallout = CALLOUT_GEOMETRY[activeStep] ?? CALLOUT_GEOMETRY[0];
  const activeTheme = STAGE_THEMES[activeStep] ?? STAGE_THEMES[0];
  const activeProduct = stageProducts[activeStep];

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
      onMouseEnter: () => (onHoverStep ?? onSelectStep)?.(stageIndex),
    };
  };

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <div className="relative w-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 920 560"
          className="block h-auto w-full select-none"
          role="img"
          aria-label="Enviro Supreme 7-Layer Roof Waterproofing Cross-Section Diagram"
        >
          <defs>
            <filter
              id="es7l-concreteNoise"
              x="0%"
              y="0%"
              width="100%"
              height="100%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.75"
                numOctaves={3}
                seed={7}
                result="noise"
              />
              <feColorMatrix
                type="saturate"
                values="0"
                in="noise"
                result="grayNoise"
              />
              <feComponentTransfer in="grayNoise" result="softNoise">
                <feFuncA type="linear" slope={0.22} />
              </feComponentTransfer>
              <feBlend in="SourceGraphic" in2="softNoise" mode="multiply" />
            </filter>

            <linearGradient
              id="es7l-concreteGrad"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#a2a6ab" />
              <stop offset="100%" stopColor="#858a90" />
            </linearGradient>

            <linearGradient
              id="es7l-l1Front"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#92887d" />
              <stop offset="100%" stopColor="#7c7369" />
            </linearGradient>

            <linearGradient
              id="es7l-l2Front"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#bcbfc4" />
              <stop offset="100%" stopColor="#a8acb2" />
            </linearGradient>

            <linearGradient
              id="es7l-l3Front"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#9e968e" />
              <stop offset="100%" stopColor="#8c847b" />
            </linearGradient>

            <linearGradient
              id="es7l-l4Front"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#f0f9ff" />
              <stop offset="100%" stopColor="#d8f0fd" />
            </linearGradient>

            <linearGradient
              id="es7l-l5Front"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#f8fcff" />
              <stop offset="100%" stopColor="#e2f2fc" />
            </linearGradient>

            <linearGradient
              id="es7l-l6Front"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#b9c7d6" />
              <stop offset="100%" stopColor="#9fb0c2" />
            </linearGradient>

            <linearGradient
              id="es7l-l7Front"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#bfcfe0" />
              <stop offset="100%" stopColor="#a4b7cb" />
            </linearGradient>

            <marker
              id="es7l-arrowPink"
              viewBox="0 0 10 10"
              refX={7}
              refY={5}
              markerWidth={5}
              markerHeight={5}
              orient="auto-start-reverse"
            >
              <path
                d="M 1 1.5 L 8.5 5 L 1 8.5"
                fill="none"
                stroke="#db1f6e"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {/* STAGE 0: Concrete Roof Slab Base */}
          <g id="stage-0-concrete-base">
            <rect
              x={84}
              y={378}
              width={676}
              height={148}
              fill="url(#es7l-concreteGrad)"
            />
            <rect
              x={84}
              y={378}
              width={676}
              height={148}
              fill="url(#es7l-concreteGrad)"
              filter="url(#es7l-concreteNoise)"
              opacity={0.45}
            />
            <text
              x={130}
              y={346}
              textAnchor="end"
              fontSize={10.5}
              fontWeight={600}
              fill="#334155"
            >
              After Grinding &amp; Cleaning
            </text>
            <text
              x={130}
              y={360}
              textAnchor="end"
              fontSize={10.5}
              fontWeight={600}
              fill="#334155"
            >
              The Roof Top
            </text>
            <text x={774} y={505} fontSize={11} fontWeight={700} fill="#1e293b">
              Step 0 • Roof Base
            </text>
            <text x={774} y={520} fontSize={10} fill="#64748b">
              Diamond-Ground
            </text>
          </g>

          {/* STAGE 1: Layer 1 — LatexShield */}
          <motion.g id="stage-1-latexshield" {...getStageMotionProps(0)}>
            <polygon
              points="138,368 160,342 236,342 236,454 760,454 760,486 138,486"
              fill="#a69f98"
            />
            <rect
              x={160}
              y={342}
              width={76}
              height={112}
              fill="url(#es7l-l1Front)"
            />
            <line
              x1={160}
              y1={342}
              x2={160}
              y2={454}
              stroke="#ffffff"
              strokeWidth={0.8}
              opacity={0.25}
            />

            <text x={774} y={468} fontSize={11} fontWeight={700} fill="#1e293b">
              1st Layer
            </text>
            <text
              x={774}
              y={482}
              fontSize={10.5}
              fontWeight={600}
              fill="#0b66c3"
            >
              150–200 µm DFT
            </text>

            <path
              d="M 182,334 Q 198,312 192,286"
              fill="none"
              stroke="#db1f6e"
              strokeWidth={2.2}
              markerEnd="url(#es7l-arrowPink)"
            />
            <text
              x={150}
              y={232}
              textAnchor="middle"
              fontSize={15}
              fontWeight={800}
            >
              <tspan fill="#0b66c3">Latex</tspan>
              <tspan fill="#e11d48">S</tspan>
              <tspan fill="#0b66c3">hield</tspan>
            </text>
            <text
              x={150}
              y={247}
              textAnchor="middle"
              fontSize={10}
              fontWeight={600}
              fill="#475569"
            >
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
              <rect
                x={236}
                y={306}
                width={76}
                height={108}
                fill="url(#es7l-l2Front)"
              />
              <line
                x1={236}
                y1={306}
                x2={236}
                y2={414}
                stroke="#ffffff"
                strokeWidth={0.8}
                opacity={0.35}
              />
            </g>

            <g id="layer-3">
              <polygon
                points="290,296 312,270 388,270 388,376 760,376 760,414 290,414"
                fill="#bbb6af"
              />
              <rect
                x={312}
                y={270}
                width={76}
                height={106}
                fill="url(#es7l-l3Front)"
              />
              <line
                x1={312}
                y1={270}
                x2={312}
                y2={376}
                stroke="#ffffff"
                strokeWidth={0.8}
                opacity={0.25}
              />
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
            <text
              x={774}
              y={423}
              fontSize={10.5}
              fontWeight={600}
              fill="#0b66c3"
            >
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
            <text
              x={292}
              y={170}
              textAnchor="middle"
              fontSize={15}
              fontWeight={800}
            >
              <tspan fill="#0b66c3">Bond</tspan>
              <tspan fill="#e11d48">S</tspan>
              <tspan fill="#0b66c3">hield</tspan>
            </text>
            <text
              x={292}
              y={185}
              textAnchor="middle"
              fontSize={10}
              fontWeight={600}
              fill="#475569"
            >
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
              <rect
                x={388}
                y={236}
                width={76}
                height={106}
                fill="url(#es7l-l4Front)"
              />
              <line
                x1={388}
                y1={236}
                x2={388}
                y2={342}
                stroke="#93c5fd"
                strokeWidth={0.8}
                opacity={0.5}
              />
            </g>

            <g id="layer-5">
              <polygon
                points="442,228 464,202 540,202 540,308 760,308 760,342 442,342"
                fill="#cde9fb"
              />
              <rect
                x={464}
                y={202}
                width={76}
                height={106}
                fill="url(#es7l-l5Front)"
              />
              <line
                x1={464}
                y1={202}
                x2={464}
                y2={308}
                stroke="#93c5fd"
                strokeWidth={0.8}
                opacity={0.5}
              />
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
            <text
              x={774}
              y={353}
              fontSize={10.5}
              fontWeight={600}
              fill="#0b66c3"
            >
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
            <text
              x={454}
              y={102}
              textAnchor="middle"
              fontSize={15}
              fontWeight={800}
            >
              <tspan fill="#0b66c3">Gum</tspan>
              <tspan fill="#e11d48">S</tspan>
              <tspan fill="#0b66c3">hield</tspan>
            </text>
            <text
              x={454}
              y={117}
              textAnchor="middle"
              fontSize={10}
              fontWeight={600}
              fill="#475569"
            >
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
              <rect
                x={540}
                y={170}
                width={76}
                height={106}
                fill="url(#es7l-l6Front)"
              />
              <line
                x1={540}
                y1={170}
                x2={540}
                y2={276}
                stroke="#ffffff"
                strokeWidth={0.8}
                opacity={0.35}
              />
            </g>

            <g id="layer-7">
              <polygon
                points="594,164 616,138 760,138 760,276 594,276"
                fill="#d5e1eb"
              />
              <rect
                x={616}
                y={138}
                width={144}
                height={106}
                fill="url(#es7l-l7Front)"
              />
              <line
                x1={616}
                y1={138}
                x2={616}
                y2={244}
                stroke="#ffffff"
                strokeWidth={0.8}
                opacity={0.4}
              />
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
            <text
              x={774}
              y={287}
              fontSize={10.5}
              fontWeight={600}
              fill="#0b66c3"
            >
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
            <text
              x={668}
              y={38}
              textAnchor="middle"
              fontSize={15}
              fontWeight={800}
            >
              <tspan fill="#0b66c3">PU Aqua</tspan>
              <tspan fill="#e11d48">S</tspan>
              <tspan fill="#0b66c3">hield</tspan>
            </text>
            <text
              x={668}
              y={53}
              textAnchor="middle"
              fontSize={10}
              fontWeight={600}
              fill="#475569"
            >
              Solar-Reflective Top Coats
            </text>
            <text x={668} y={68} textAnchor="middle" fontSize={10} fill="#64748b">
              • Lowers roof heat &amp; UV resistant
            </text>
            <text x={668} y={81} textAnchor="middle" fontSize={10} fill="#64748b">
              • 100% waterproof, anti-algae &amp; fungi
            </text>
          </motion.g>

          {/* Animated Leader Line Overlay */}
          {isInspecting && activeProduct && (
            <g key={`leader-${activeStep}`} className="pointer-events-none">
              {/* Pulsing ring around slab anchor */}
              <motion.circle
                cx={activeCallout.dotX}
                cy={activeCallout.dotY}
                r={10}
                fill={activeTheme.hex}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{
                  scale: [0.9, 1.35, 0.9],
                  opacity: [0.32, 0.12, 0.32],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              {/* Crisp anchor dot */}
              <motion.circle
                cx={activeCallout.dotX}
                cy={activeCallout.dotY}
                r={4.5}
                fill={activeTheme.hex}
                stroke="#ffffff"
                strokeWidth={2}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.16 }}
              />
              {/* White halo under line for legibility across layers */}
              <motion.path
                d={activeCallout.path}
                fill="none"
                stroke="#ffffff"
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.9}
                initial={
                  prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }
                }
                animate={{ pathLength: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              {/* Animated colored elbow line */}
              <motion.path
                d={activeCallout.path}
                fill="none"
                stroke={activeTheme.hex}
                strokeWidth={2.25}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={
                  prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }
                }
                animate={{ pathLength: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </g>
          )}
        </svg>

        {/* Floating Product Callout Modal */}
        {isInspecting && activeProduct && (
          <motion.div
            key={`modal-${activeStep}`}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    scale: 0.95,
                    x: activeCallout.side === "right" ? -8 : 8,
                  }
            }
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseEnter={onModalEnter}
            style={activeCallout.modalStyle}
            className={`absolute z-20 w-[46%] max-w-[290px] -translate-y-1/2 ${
              activeStep === 2 ? "max-lg:!left-[2%] max-lg:!right-auto" : ""
            }`}
          >
            <Link
              href={activeProduct.href}
              className={`group block overflow-hidden rounded-xl border bg-white/95 p-2.5 shadow-[0_18px_42px_-10px_rgba(0,51,78,0.28)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 sm:rounded-2xl sm:p-3.5 md:p-4 ${activeTheme.cardBorder}`}
            >
              <div className="flex items-start gap-2 sm:gap-3">
                {/* Product thumbnail */}
                <div className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-mist sm:size-12 sm:rounded-xl md:size-14">
                  {activeProduct.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={activeProduct.imageUrl}
                      alt={activeProduct.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <Layers
                      size={18}
                      className={activeTheme.linkText}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <span
                    className={`inline-block rounded-md px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.06em] sm:px-2 sm:text-[10px] ${activeTheme.badge}`}
                  >
                    {activeProduct.layerLabel}
                  </span>
                  <h4
                    className={`mt-0.5 truncate text-[12px] font-bold leading-snug text-navy transition-colors sm:mt-1 sm:text-[14px] md:text-[15px] ${activeTheme.titleHover}`}
                  >
                    {activeProduct.name}
                  </h4>
                  <span className="block font-mono text-[9px] font-medium text-ink/65 sm:text-[10px]">
                    {activeProduct.dft}
                  </span>
                </div>
              </div>

              <p className="mt-2 hidden line-clamp-2 text-[11px] leading-relaxed text-ink/80 sm:mt-2.5 sm:block sm:text-[12px]">
                {activeProduct.shortDescription}
              </p>

              <div
                className={`mt-2 flex items-center justify-between border-t border-line/70 pt-2 text-[10px] font-semibold sm:mt-3 sm:pt-2.5 sm:text-[11px] ${activeTheme.linkText}`}
              >
                <span>View product details</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
