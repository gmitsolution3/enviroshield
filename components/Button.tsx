"use client";

import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import Link from "next/link";
import { useState, type MouseEvent, type ReactNode } from "react";

import { EASE } from "./animations/variants";

export type ButtonColor =
  | "blue"
  | "purple"
  | "sky"
  | "cyan"
  | "green"
  | "orange"
  | "slate";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "light" | "outline";
  color?: ButtonColor;
  className?: string;
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
};

const primaryColorMap: Record<
  ButtonColor,
  { base: string; fill: string; glow: string }
> = {
  blue: {
    base: "bg-blue text-white shadow-[0_4px_14px_rgba(1,110,220,0.22)] hover:shadow-[0_8px_22px_rgba(1,110,220,0.32)]",
    fill: "bg-[#005cb9]",
    glow: "rgba(255,255,255,0.28)",
  },
  purple: {
    base: "bg-paint-purple text-white shadow-[0_4px_14px_rgba(173,32,142,0.24)] hover:shadow-[0_8px_22px_rgba(173,32,142,0.34)]",
    fill: "bg-[#8a1870]",
    glow: "rgba(255,255,255,0.28)",
  },
  sky: {
    base: "bg-paint-sky text-white shadow-[0_4px_14px_rgba(38,145,201,0.24)] hover:shadow-[0_8px_22px_rgba(38,145,201,0.34)]",
    fill: "bg-[#1d76a6]",
    glow: "rgba(255,255,255,0.28)",
  },
  cyan: {
    base: "bg-paint-cyan text-white shadow-[0_4px_14px_rgba(0,167,163,0.24)] hover:shadow-[0_8px_22px_rgba(0,167,163,0.34)]",
    fill: "bg-[#008582]",
    glow: "rgba(255,255,255,0.28)",
  },
  green: {
    base: "bg-paint-green text-white shadow-[0_4px_14px_rgba(94,174,89,0.24)] hover:shadow-[0_8px_22px_rgba(94,174,89,0.34)]",
    fill: "bg-[#4b9146]",
    glow: "rgba(255,255,255,0.28)",
  },
  orange: {
    base: "bg-paint-orange text-white shadow-[0_4px_14px_rgba(247,141,30,0.24)] hover:shadow-[0_8px_22px_rgba(247,141,30,0.34)]",
    fill: "bg-[#d9770f]",
    glow: "rgba(255,255,255,0.28)",
  },
  slate: {
    base: "bg-paint-slate text-white shadow-[0_4px_14px_rgba(79,84,104,0.24)] hover:shadow-[0_8px_22px_rgba(79,84,104,0.34)]",
    fill: "bg-[#3d4152]",
    glow: "rgba(255,255,255,0.28)",
  },
};

const outlineColorMap: Record<
  ButtonColor,
  { base: string; fill: string; glow: string }
> = {
  blue: {
    base: "border border-blue bg-transparent text-blue hover:text-white",
    fill: "bg-blue",
    glow: "rgba(255,255,255,0.25)",
  },
  purple: {
    base: "border border-paint-purple bg-transparent text-paint-purple hover:text-white",
    fill: "bg-paint-purple",
    glow: "rgba(255,255,255,0.25)",
  },
  sky: {
    base: "border border-paint-sky bg-transparent text-paint-sky hover:text-white",
    fill: "bg-paint-sky",
    glow: "rgba(255,255,255,0.25)",
  },
  cyan: {
    base: "border border-paint-cyan bg-transparent text-paint-cyan hover:text-white",
    fill: "bg-paint-cyan",
    glow: "rgba(255,255,255,0.25)",
  },
  green: {
    base: "border border-paint-green bg-transparent text-paint-green hover:text-white",
    fill: "bg-paint-green",
    glow: "rgba(255,255,255,0.25)",
  },
  orange: {
    base: "border border-paint-orange bg-transparent text-paint-orange hover:text-white",
    fill: "bg-paint-orange",
    glow: "rgba(255,255,255,0.25)",
  },
  slate: {
    base: "border border-paint-slate bg-transparent text-paint-slate hover:text-white",
    fill: "bg-paint-slate",
    glow: "rgba(255,255,255,0.25)",
  },
};

const lightColorMap: Record<
  ButtonColor,
  { base: string; fill: string; glow: string }
> = {
  blue: {
    base: "bg-white text-navy shadow-[0_4px_14px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_22px_rgba(0,0,0,0.14)]",
    fill: "bg-[#e6eef5]",
    glow: "rgba(1,110,220,0.14)",
  },
  purple: {
    base: "bg-white text-navy shadow-[0_4px_14px_rgba(0,0,0,0.08)] hover:text-white hover:shadow-[0_8px_22px_rgba(173,32,142,0.28)]",
    fill: "bg-paint-purple",
    glow: "rgba(255,255,255,0.25)",
  },
  sky: {
    base: "bg-white text-navy shadow-[0_4px_14px_rgba(0,0,0,0.08)] hover:text-white hover:shadow-[0_8px_22px_rgba(38,145,201,0.28)]",
    fill: "bg-paint-sky",
    glow: "rgba(255,255,255,0.25)",
  },
  cyan: {
    base: "bg-white text-navy shadow-[0_4px_14px_rgba(0,0,0,0.08)] hover:text-white hover:shadow-[0_8px_22px_rgba(0,167,163,0.28)]",
    fill: "bg-paint-cyan",
    glow: "rgba(255,255,255,0.25)",
  },
  green: {
    base: "bg-white text-navy shadow-[0_4px_14px_rgba(0,0,0,0.08)] hover:text-white hover:shadow-[0_8px_22px_rgba(94,174,89,0.28)]",
    fill: "bg-paint-green",
    glow: "rgba(255,255,255,0.25)",
  },
  orange: {
    base: "bg-white text-navy shadow-[0_4px_14px_rgba(0,0,0,0.08)] hover:text-white hover:shadow-[0_8px_22px_rgba(247,141,30,0.28)]",
    fill: "bg-paint-orange",
    glow: "rgba(255,255,255,0.25)",
  },
  slate: {
    base: "bg-white text-navy shadow-[0_4px_14px_rgba(0,0,0,0.08)] hover:text-white hover:shadow-[0_8px_22px_rgba(79,84,104,0.28)]",
    fill: "bg-paint-slate",
    glow: "rgba(255,255,255,0.25)",
  },
};

export function Button({
  href,
  children,
  variant = "primary",
  color = "blue",
  className = "",
  fullWidth = false,
  type = "button",
  disabled = false,
  onClick,
}: ButtonProps) {
  const reduce = useReducedMotion();
  const v =
    variant === "primary"
      ? primaryColorMap[color]
      : variant === "outline"
        ? outlineColorMap[color]
        : lightColorMap[color];

  const [hovered, setHovered] = useState(false);
  const [side, setSide] = useState<"left" | "right">("left");

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(110px circle at ${mx}px ${my}px, ${v.glow}, transparent 70%)`;

  const sideOf = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return e.clientX - r.left < r.width / 2 ? "left" : "right";
  };

  const handleEnter = (e: MouseEvent<HTMLElement>) => {
    setSide(sideOf(e));
    setHovered(true);
  };

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const handleLeave = (e: MouseEvent<HTMLElement>) => {
    setSide(sideOf(e));
    setHovered(false);
  };

  const wrapperWidth = fullWidth ? "flex w-full" : "inline-flex";

  const classes = `group/btn relative isolate inline-flex min-h-12 items-center justify-center gap-[9px] overflow-hidden px-5 text-[13px] font-bold tracking-[0.01em] transition-[color,box-shadow] duration-300 !rounded-4xl ${
    fullWidth ? "w-full" : ""
  } ${v.base} ${className}`;

  const content = (
    <>
      <motion.span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 ${v.fill}`}
        style={{ originX: side === "left" ? 0 : 1 }}
        initial={false}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
      />

      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: glow }}
        initial={false}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <span>{children}</span>

      <span
        aria-hidden="true"
        className="relative inline-flex size-4 overflow-hidden"
      >
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 ease-out group-hover/btn:translate-x-full group-hover/btn:-translate-y-full"
        />
        <ArrowUpRight
          size={16}
          className="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-300 ease-out group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
        />
      </span>
    </>
  );

  return (
    <span
      className={wrapperWidth}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onFocus={() => {
        setSide("left");
        setHovered(true);
      }}
      onBlur={() => setHovered(false)}
    >
      <motion.span
        className={wrapperWidth}
        whileHover={reduce ? undefined : { y: -2 }}
        whileTap={reduce ? undefined : { scale: 0.96 }}
        transition={{ duration: 0.25, ease: EASE }}
      >
        {href ? (
          <Link href={href} className={classes}>
            {content}
          </Link>
        ) : (
          <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={classes}
          >
            {content}
          </button>
        )}
      </motion.span>
    </span>
  );
}
