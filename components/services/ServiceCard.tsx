"use client";

import { IService } from "@/types";
import { ArrowUpRight, Briefcase, ListChecks } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { fadeUp, viewportOnce } from "../animations/variants";

interface ServiceCardTheme {
  cardBorderShadow: string;
  dotBg: string;
  accentText: string;
  hoverText: string;
}

const SERVICE_CARD_THEMES: ServiceCardTheme[] = [
  {
    cardBorderShadow:
      "border-paint-cyan/30 shadow-[0_8px_24px_rgba(0,167,163,0.10)] hover:border-paint-cyan hover:shadow-[0_20px_44px_rgba(0,167,163,0.24)]",
    dotBg: "bg-paint-cyan",
    accentText: "text-paint-cyan",
    hoverText: "group-hover:text-paint-cyan",
  },
  {
    cardBorderShadow:
      "border-paint-purple/30 shadow-[0_8px_24px_rgba(173,32,142,0.10)] hover:border-paint-purple hover:shadow-[0_20px_44px_rgba(173,32,142,0.24)]",
    dotBg: "bg-paint-purple",
    accentText: "text-paint-purple",
    hoverText: "group-hover:text-paint-purple",
  },
  {
    cardBorderShadow:
      "border-paint-orange/30 shadow-[0_8px_24px_rgba(247,141,30,0.10)] hover:border-paint-orange hover:shadow-[0_20px_44px_rgba(247,141,30,0.24)]",
    dotBg: "bg-paint-orange",
    accentText: "text-paint-orange",
    hoverText: "group-hover:text-paint-orange",
  },
  {
    cardBorderShadow:
      "border-paint-sky/30 shadow-[0_8px_24px_rgba(38,145,201,0.10)] hover:border-paint-sky hover:shadow-[0_20px_44px_rgba(38,145,201,0.24)]",
    dotBg: "bg-paint-sky",
    accentText: "text-paint-sky",
    hoverText: "group-hover:text-paint-sky",
  },
  {
    cardBorderShadow:
      "border-paint-green/30 shadow-[0_8px_24px_rgba(94,174,89,0.10)] hover:border-paint-green hover:shadow-[0_20px_44px_rgba(94,174,89,0.24)]",
    dotBg: "bg-paint-green",
    accentText: "text-paint-green",
    hoverText: "group-hover:text-paint-green",
  },
  {
    cardBorderShadow:
      "border-paint-slate/30 shadow-[0_8px_24px_rgba(79,84,104,0.10)] hover:border-paint-slate hover:shadow-[0_20px_44px_rgba(79,84,104,0.24)]",
    dotBg: "bg-paint-slate",
    accentText: "text-paint-slate",
    hoverText: "group-hover:text-paint-slate",
  },
];

export default function ServiceCard({
  service,
  index = 0,
}: {
  service: IService;
  index?: number;
}) {
  const projectCount = service.projects?.length ?? 0;
  const stepCount = service.process?.items?.length ?? 0;
  const cardNumber = String(index + 1).padStart(2, "0");
  const theme = SERVICE_CARD_THEMES[index % SERVICE_CARD_THEMES.length];

  return (
    <motion.article
      className={`group relative isolate flex h-[480px] flex-col justify-end overflow-hidden rounded-2xl border bg-navy transition-[border-color,box-shadow] duration-300 md:h-[512px] ${theme.cardBorderShadow}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay: (index % 4) * 0.08 }}
    >
      {/* Full-bleed Photo Canvas */}
      <div className="absolute inset-0 overflow-hidden bg-mist">
        <Image
          src={service.primaryImage.url}
          alt={service.primaryImage.alt || service.name}
          fill
          sizes="(max-width: 768px) 90vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover"
        />

        {/* Subtle bottom scrim for floating panel separation */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/15 to-transparent"
        />
      </div>

      {/* Top Tag */}
      <div className="pointer-events-none relative z-10 mb-auto flex items-center justify-between p-4">
        {service.isFeatured ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/95 px-3 py-1 text-xs font-medium text-navy shadow-xs backdrop-blur-sm">
            <span className={`size-1.5 rounded-full ${theme.dotBg}`} aria-hidden="true" />
            Featured
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full border border-white/20 bg-navy/75 px-2.5 py-1 text-xs font-medium tabular-nums text-white backdrop-blur-sm">
            {cardNumber}
          </span>
        )}
      </div>

      {/* Floating Architectural Spec Panel */}
      <div className="relative z-10 mx-3 mb-3 overflow-hidden rounded-xl border border-slate-200/80 bg-white/95 p-5 shadow-sm backdrop-blur-md transition-colors duration-200 group-hover:bg-white">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className={`text-xs font-medium tabular-nums ${theme.accentText}`}>
            System {cardNumber}
          </span>

          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold text-navy transition-colors duration-200 ${theme.hoverText}`}
          >
            Explore
            <ArrowUpRight
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        <h3
          className={`mb-2 line-clamp-2 text-[20px] font-semibold leading-snug tracking-[-0.02em] text-navy transition-colors duration-200 ${theme.hoverText}`}
        >
          {service.name}
        </h3>

        <p className="mb-3 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
          {service.description}
        </p>

        {(stepCount > 0 || projectCount > 0) && (
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-xs font-medium tabular-nums text-slate-600">
            {stepCount > 0 && (
              <span className="inline-flex items-center gap-2 rounded-lg bg-slate-100/80 px-2.5 py-1">
                <ListChecks
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-slate-400"
                />
                {stepCount}-step process
              </span>
            )}

            {projectCount > 0 && (
              <span className="inline-flex items-center gap-2 rounded-lg bg-slate-100/80 px-2.5 py-1">
                <Briefcase
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-slate-400"
                />
                {projectCount} {projectCount === 1 ? "project" : "projects"}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Whole-card link */}
      <Link
        href={`/services/${service.slug}`}
        aria-label={`Learn more about ${service.name}`}
        className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
      />
    </motion.article>
  );
}
