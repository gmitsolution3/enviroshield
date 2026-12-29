import { FileText, ImageOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button, type ButtonColor } from "@/components/Button";
import { getProductImageUrl } from "@/lib/products/images";
import { getTrustedTdsUrl } from "@/lib/products/tds";
import type { IPublishedProduct } from "@/types/product.type";

const CURRENCY = "৳";

interface ProductCardTheme {
  buttonColor: ButtonColor;
  cardClass: string;
  priceText: string;
}

const PRODUCT_CARD_THEMES: ProductCardTheme[] = [
  {
    buttonColor: "purple",
    cardClass:
      "border-paint-purple/25 shadow-[0_8px_24px_rgba(173,32,142,0.08)] hover:border-paint-purple hover:shadow-[0_18px_40px_rgba(173,32,142,0.22)]",
    priceText: "text-paint-purple",
  },
  {
    buttonColor: "cyan",
    cardClass:
      "border-paint-cyan/25 shadow-[0_8px_24px_rgba(0,167,163,0.08)] hover:border-paint-cyan hover:shadow-[0_18px_40px_rgba(0,167,163,0.22)]",
    priceText: "text-paint-cyan",
  },
  {
    buttonColor: "orange",
    cardClass:
      "border-paint-orange/25 shadow-[0_8px_24px_rgba(247,141,30,0.08)] hover:border-paint-orange hover:shadow-[0_18px_40px_rgba(247,141,30,0.22)]",
    priceText: "text-paint-orange",
  },
  {
    buttonColor: "sky",
    cardClass:
      "border-paint-sky/25 shadow-[0_8px_24px_rgba(38,145,201,0.08)] hover:border-paint-sky hover:shadow-[0_18px_40px_rgba(38,145,201,0.22)]",
    priceText: "text-paint-sky",
  },
  {
    buttonColor: "green",
    cardClass:
      "border-paint-green/25 shadow-[0_8px_24px_rgba(94,174,89,0.08)] hover:border-paint-green hover:shadow-[0_18px_40px_rgba(94,174,89,0.22)]",
    priceText: "text-paint-green",
  },
  {
    buttonColor: "slate",
    cardClass:
      "border-paint-slate/25 shadow-[0_8px_24px_rgba(79,84,104,0.08)] hover:border-paint-slate hover:shadow-[0_18px_40px_rgba(79,84,104,0.22)]",
    priceText: "text-paint-slate",
  },
];

function getProductThemeIndex(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash % PRODUCT_CARD_THEMES.length;
}

export function ProductCard({
  product,
  index,
}: {
  product: IPublishedProduct;
  index?: number;
}) {
  const themeIndex =
    typeof index === "number"
      ? index % PRODUCT_CARD_THEMES.length
      : getProductThemeIndex(product._id || product.slug || product.name);
  const theme = PRODUCT_CARD_THEMES[themeIndex];
  const name = product.name;
  const slug = product.slug;
  const category = product.categoryId?.name || "Product";
  const imageUrl = product.primaryImage?.url;
  const imageAlt = product.primaryImage?.alt || name;
  const description = product.shortDescription;
  const sku = product.sku;
  const price = product.price;
  const stockQuantity = product.stockQuantity;
  const lowStockThreshold = product.lowStockThreshold;
  const isFeatured = product.isFeatured;
  const tdsUrl = product.tdsUrl;

  const detailsHref = `/products/${slug}`;
  const safeTdsUrl = getTrustedTdsUrl(tdsUrl);
  const safeImageUrl = getProductImageUrl(imageUrl);

  const availableQuantity = Number.isFinite(stockQuantity)
    ? Math.max(0, stockQuantity)
    : 0;

  const threshold = Number.isFinite(lowStockThreshold)
    ? Math.max(0, lowStockThreshold ?? 5)
    : 0;

  const outOfStock = availableQuantity === 0;
  const lowStock =
    !outOfStock && availableQuantity <= threshold;

  return (
    <article
      className={`group/card relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-500 hover:-translate-y-1 ${theme.cardClass}`}
    >
      <Link
        href={detailsHref}
        aria-label={`View ${name}`}
        className="relative block aspect-[4/3] overflow-hidden bg-white p-4 sm:p-5"
      >
        {safeImageUrl ? (
          <div className="relative h-full w-full">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 bottom-0 h-5 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,51,78,0.16)_0%,transparent_72%)] transition-transform duration-500 ease-out group-hover/card:scale-90 group-hover/card:opacity-75"
            />
            <Image
              src={safeImageUrl}
              alt={imageAlt || name}
              fill
              sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className={`object-contain mix-blend-multiply drop-shadow-[0_14px_18px_rgba(0,51,78,0.16)] transition-all duration-500 ease-out group-hover/card:-translate-y-1.5 group-hover/card:scale-105 group-hover/card:drop-shadow-[0_22px_26px_rgba(0,51,78,0.24)] ${
                outOfStock ? "opacity-60 grayscale" : ""
              }`}
            />
          </div>
        ) : (
          <span className="flex h-full w-full items-center justify-center text-ink/30">
            <ImageOff size={40} aria-hidden="true" />
          </span>
        )}
      </Link>

      <div className="pointer-events-none absolute left-4 top-4 flex flex-col items-start gap-2">
        {isFeatured && (
          <span className="rounded-full bg-blue px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_4px_12px_rgba(1,110,220,0.35)]">
            Featured
          </span>
        )}

        {outOfStock ? (
          <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            Out of stock
          </span>
        ) : lowStock ? (
          <span className="rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            Only {availableQuantity} left
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="truncate rounded-full bg-mist px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-deep">
            {category}
          </span>

          {sku && (
            <span className="shrink-0 text-[11px] text-ink/50">
              SKU: {sku}
            </span>
          )}
        </div>

        <h3 className="text-[17px] font-bold leading-snug text-navy">
          <Link
            href={detailsHref}
            className="transition-colors hover:text-blue"
          >
            {name}
          </Link>
        </h3>

        {description && (
          <p className="line-clamp-2 text-sm leading-relaxed text-ink/70">
            {description}
          </p>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-ink/50">
              {product.variants && product.variants.length > 1 ? "Starting from" : "Price"}
            </p>

            <p className={`text-[22px] font-extrabold leading-none ${theme.priceText}`}>
              {(() => {
                const variants = product.variants || [];
                const lowestPrice =
                  variants.length > 0
                    ? Math.min(...variants.map((v) => v.price))
                    : price;

                if (lowestPrice !== null && Number.isFinite(lowestPrice) && lowestPrice >= 0) {
                  return variants.length > 1
                    ? `From ${CURRENCY}${lowestPrice.toLocaleString("en-BD")}`
                    : `${CURRENCY}${lowestPrice.toLocaleString("en-BD")}`;
                }
                return "Contact us";
              })()}
            </p>
          </div>

          {safeTdsUrl && (
            <a
              href={safeTdsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open technical data sheet for ${name} in a new tab`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink/70 transition-colors hover:border-blue hover:text-blue"
            >
              <FileText size={14} aria-hidden="true" />
              View TDS
            </a>
          )}
        </div>

        <Button
          href={detailsHref}
          variant="outline"
          color={theme.buttonColor}
          fullWidth
          className="mt-2"
        >
          View details
        </Button>
      </div>
    </article>
  );
}