"use client";
import { formatDate } from "@/lib/utils";

import type { IBlog } from "@/types/blog.type";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { fadeUp, viewportOnce } from "../animations/variants";

function PhotoFx() {
  return (
    <>
      {/* soft darken */}
      <span
        className="pointer-events-none absolute inset-0 bg-navy/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* inner frame */}
      <span
        className="pointer-events-none absolute inset-3 scale-110 rounded-[12px] border border-white/80 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* diagonal shine */}
      <span
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[500%]"
        aria-hidden="true"
      />
    </>
  );
}

interface BlogHoverTheme {
  cardBorderHover: string;
  titleHover: string;
  arrowHover: string;
}

const BLOG_HOVER_THEMES: BlogHoverTheme[] = [
  {
    cardBorderHover: "hover:border-paint-green/45",
    titleHover: "group-hover:text-paint-green",
    arrowHover:
      "group-hover:border-paint-green group-hover:bg-paint-green group-hover:text-white",
  },
  {
    cardBorderHover: "hover:border-paint-purple/45",
    titleHover: "group-hover:text-paint-purple",
    arrowHover:
      "group-hover:border-paint-purple group-hover:bg-paint-purple group-hover:text-white",
  },
  {
    cardBorderHover: "hover:border-paint-orange/45",
    titleHover: "group-hover:text-paint-orange",
    arrowHover:
      "group-hover:border-paint-orange group-hover:bg-paint-orange group-hover:text-white",
  },
  {
    cardBorderHover: "hover:border-paint-cyan/45",
    titleHover: "group-hover:text-paint-cyan",
    arrowHover:
      "group-hover:border-paint-cyan group-hover:bg-paint-cyan group-hover:text-white",
  },
  {
    cardBorderHover: "hover:border-paint-sky/45",
    titleHover: "group-hover:text-paint-sky",
    arrowHover:
      "group-hover:border-paint-sky group-hover:bg-paint-sky group-hover:text-white",
  },
  {
    cardBorderHover: "hover:border-paint-slate/45",
    titleHover: "group-hover:text-paint-slate",
    arrowHover:
      "group-hover:border-paint-slate group-hover:bg-paint-slate group-hover:text-white",
  },
];

export default function BlogCard({
  post,
  index = 0,
}: {
  post: IBlog;
  index?: number;
}) {
  const reduce = useReducedMotion();
  const hoverTheme = BLOG_HOVER_THEMES[index % BLOG_HOVER_THEMES.length];

  const publishedDate = post.publishedAt ? formatDate(post.publishedAt, { day: "2-digit" }) : null;

  const primaryTag = post.tags?.[0];
  const authorName = post.author?.name || "Enviroshield";
  const authorImage = post.author?.image;

  return (
    <motion.article
      className="group h-full"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay: (index % 3) * 0.1 }}
      whileHover={
        reduce ? undefined : { y: -6, transition: { duration: 0.3 } }
      }
    >
      <Link
        href={`/blog/${post.slug}`}
        aria-label={`Read ${post.title}`}
        className={`flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:shadow-[0_18px_40px_-16px_rgba(0,51,78,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue ${hoverTheme.cardBorderHover}`}
      >
        {/* Cover */}
        <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-mist">
          {post.coverImage?.url && (
            <Image
              src={post.coverImage.url}
              alt={post.coverImage.alt || post.title}
              fill
              sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
              className="object-cover transition-transform duration-[0.6s] group-hover:scale-[1.04]"
            />
          )}

          <PhotoFx />

          {primaryTag && (
            <span className="absolute left-4 top-4 z-10 rounded-full bg-white px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-navy">
              {primaryTag}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6 max-[600px]:p-5">
          {publishedDate && (
            <time
              dateTime={post.publishedAt ?? undefined}
              className="mb-3 flex items-center gap-2 text-[12px] font-medium text-ink/70"
            >
              <CalendarDays
                size={14}
                aria-hidden="true"
                className="text-blue"
              />
              {publishedDate}
            </time>
          )}

          <h3
            className={`mb-3 line-clamp-2 text-[22px] font-extrabold leading-[1.2] tracking-[-0.03em] text-navy transition-colors duration-300 ${hoverTheme.titleHover}`}
          >
            {post.title}
          </h3>

          <p className="mb-6 line-clamp-3 text-[14px] leading-[1.7] text-ink">
            {post.excerpt}
          </p>

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-5">
            <div className="flex min-w-0 items-center gap-3">
              {authorImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={authorImage}
                  alt=""
                  aria-hidden="true"
                  className="size-9 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-blue/10 text-[14px] font-extrabold text-blue"
                >
                  {authorName.charAt(0)}
                </span>
              )}

              <div className="min-w-0">
                <p className="truncate text-[13px] font-bold text-navy">
                  {authorName}
                </p>
                <p className="text-[12px] text-ink/60">Author</p>
              </div>
            </div>

            <span
              aria-hidden="true"
              className={`grid size-10 shrink-0 place-items-center rounded-full border border-line text-navy transition-colors duration-300 ${hoverTheme.arrowHover}`}
            >
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
