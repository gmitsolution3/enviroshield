import type { CSSProperties } from "react";

export interface ClientPartner {
  name: string;
  logo: string;
}

export const CLIENTS: ClientPartner[] = [
  {
    name: "Enam Medical College & Hospital",
    logo: "/images/client-images/enam-medical-college.png",
  },
  {
    name: "Oriental Real Estate Limited",
    logo: "/images/client-images/oriental-real-estate.png",
  },
  {
    name: "Bangladesh Bank",
    logo: "/images/client-images/bangladesh-bank.png",
  },
  {
    name: "Holiday Inn",
    logo: "/images/client-images/holiday-inn.png",
  },
  {
    name: "Bridge Holdings",
    logo: "/images/client-images/bridge-holdings.png",
  },
  {
    name: "BRAC University",
    logo: "/images/client-images/brac-university.png",
  },
  {
    name: "Abdul Monem Ltd.",
    logo: "/images/client-images/abdul-monem.png",
  },
  {
    name: "Rupayan Housing Estate",
    logo: "/images/client-images/rupayan-housing-estate.png",
  },
  {
    name: "Anwer Khan Modern Hospital",
    logo: "/images/client-images/anwer-khan-modern.png",
  },
  {
    name: "Baywatch Army Welfare Trust",
    logo: "/images/client-images/baywatch-army-welfare-trust.png",
  },
  {
    name: "Equity Property Management",
    logo: "/images/client-images/equity-property-management.png",
  },
  {
    name: "Seagull Hotels",
    logo: "/images/client-images/seagull-hotels.png",
  },
  { name: "Finlay", logo: "/images/client-images/finlay.png" },
  {
    name: "Navana Group",
    logo: "/images/client-images/navana-group.png",
  },
  {
    name: "Hakkani Group",
    logo: "/images/client-images/hakkani-group.png",
  },
  {
    name: "Bestway Group",
    logo: "/images/client-images/bestway-group.png",
  },
  {
    name: "Link-Tex Sportswear",
    logo: "/images/client-images/link-tex-sportswear.png",
  },
  {
    name: "International Islamic University Chittagong",
    logo: "/images/client-images/iiuc.png",
  },
  {
    name: "Comfit Composite Knit Ltd.",
    logo: "/images/client-images/comfit-composite-knit.png",
  },
  {
    name: "Momen Real Estates Limited",
    logo: "/images/client-images/momen-real-estates.png",
  },
  {
    name: "Elegant Group",
    logo: "/images/client-images/elegant-group.png",
  },
  { name: "Ispahani", logo: "/images/client-images/ispahani.png" },
  {
    name: "Kurmitola Golf Club",
    logo: "/images/client-images/kurmitola-golf-club.png",
  },
  {
    name: "Bangladesh Army",
    logo: "/images/client-images/bangladesh-army.png",
  },
  {
    name: "Paramount Textile",
    logo: "/images/client-images/paramount-textile.png",
  },
  { name: "Bestway", logo: "/images/client-images/bestway.png" },
  {
    name: "Best Service",
    logo: "/images/client-images/best-service.png",
  },
  {
    name: "Nova Poultry Limited",
    logo: "/images/client-images/nova-poultry.png",
  },
  {
    name: "Le Méridien",
    logo: "/images/client-images/le-meridien.png",
  },
  {
    name: "Daffodil International University",
    logo: "/images/client-images/daffodil-international-university.png",
  },
  {
    name: "Laila Group",
    logo: "/images/client-images/laila-group.png",
  },
  {
    name: "Meghna Group of Industries",
    logo: "/images/client-images/meghna-group-of-industries.png",
  },
  {
    name: "Mithila Group of Industries",
    logo: "/images/client-images/mithila-group-of-industries.png",
  },
  { name: "ismartu", logo: "/images/client-images/ismartu.png" },
  {
    name: "United Group",
    logo: "/images/client-images/united-group.png",
  },
  {
    name: "Purbachal Bestway City",
    logo: "/images/client-images/purbachal-bestway-city.png",
  },
  {
    name: "Shimanto Convention Centre",
    logo: "/images/client-images/shimanto-convention-centre.png",
  },
  {
    name: "MIST Bangladesh",
    logo: "/images/client-images/mist-bangladesh.png",
  },
  {
    name: "Flaxen Group",
    logo: "/images/client-images/flaxen-group.png",
  },
  {
    name: "Varendra University",
    logo: "/images/client-images/varendra-university.png",
  },
  {
    name: "Shaptak Grihayan",
    logo: "/images/client-images/shaptak-grihayan.png",
  },
  {
    name: "Zaman Group",
    logo: "/images/client-images/zaman-group.png",
  },
  { name: "Base Camp", logo: "/images/client-images/base-camp.png" },
  {
    name: "Abul Khair Group",
    logo: "/images/client-images/abul-khair-group.png",
  },
  {
    name: "Unitex Group",
    logo: "/images/client-images/unitex-group.png",
  },
  { name: "Air Wing", logo: "/images/client-images/air-wing.png" },
  {
    name: "ULAB (University of Liberal Arts Bangladesh)",
    logo: "/images/client-images/ulab.png",
  },
  { name: "PMG", logo: "/images/client-images/pmg.png" },
  {
    name: "Rancon Developments",
    logo: "/images/client-images/rancon-developments.png",
  },
  {
    name: "Border Guard Bangladesh",
    logo: "/images/client-images/border-guard-bangladesh.png",
  },
  {
    name: "Park View Medical College Hospital",
    logo: "/images/client-images/park-view-medical-college.png",
  },
  { name: "OMC", logo: "/images/client-images/omc.png" },
  {
    name: "Generation Next",
    logo: "/images/client-images/generation-next.png",
  },
  {
    name: "National Development Engineers Ltd.",
    logo: "/images/client-images/national-development-engineers.png",
  },
];

/* Slider settings */
export const PER_SIDE = 9;
export const PER_SLIDE = PER_SIDE * 2;
export const AUTOPLAY_MS = 5000;
export const OUT_MS = 480;
export const IN_STAGGER = 0.07;
export const OUT_STAGGER = 0.03;

/* Pointy-top hexagon geometry derived from --hw */
export const HEX_CLIP =
  "[clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]";

export const GEOMETRY_VARS = {
  "--hg": "calc(var(--hw) * 0.08)",
  "--hh": "calc(var(--hw) * 1.1547)",
  "--pw":
    "calc(var(--hw) * 3 + var(--hg) * 2 + (var(--hw) + var(--hg)) / 2)",
  "--ph": "calc(var(--hh) * 2.5 + var(--hg) * 2)",
  "--phm": "calc(var(--hh) + (var(--hh) * 0.75 + var(--hg)) * 5)",
} as CSSProperties;

export type Phase = "hidden" | "in" | "out";

export function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

export function buildGrid<T>(
  items: T[],
  rows: number,
  colOrder: number[],
): (T | null)[][] {
  const grid: (T | null)[][] = Array.from({ length: rows }, () =>
    Array(colOrder.length).fill(null),
  );
  items.forEach((item, i) => {
    const col = colOrder[Math.floor(i / rows)];
    if (col !== undefined) grid[i % rows][col] = item;
  });
  return grid;
}

const CLIENT_HEX_SHADOWS = [
  "drop-shadow-[0_6px_14px_rgba(173,32,142,0.14)] hover:drop-shadow-[0_16px_26px_rgba(173,32,142,0.34)]",
  "drop-shadow-[0_6px_14px_rgba(38,145,201,0.14)] hover:drop-shadow-[0_16px_26px_rgba(38,145,201,0.34)]",
  "drop-shadow-[0_6px_14px_rgba(0,167,163,0.14)] hover:drop-shadow-[0_16px_26px_rgba(0,167,163,0.34)]",
  "drop-shadow-[0_6px_14px_rgba(94,174,89,0.14)] hover:drop-shadow-[0_16px_26px_rgba(94,174,89,0.34)]",
  "drop-shadow-[0_6px_14px_rgba(247,141,30,0.14)] hover:drop-shadow-[0_16px_26px_rgba(247,141,30,0.34)]",
  "drop-shadow-[0_6px_14px_rgba(79,84,104,0.14)] hover:drop-shadow-[0_16px_26px_rgba(79,84,104,0.34)]",
];

export function getClientShadowClass(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return CLIENT_HEX_SHADOWS[hash % CLIENT_HEX_SHADOWS.length];
}
