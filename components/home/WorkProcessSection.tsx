import { getPublishedProducts } from "@/lib/api/products";
import type { IPublishedProduct } from "@/types";
import type { StageProductCard } from "./SevenLayerDiagram";
import WorkProcessSectionContent from "./WorkProcessSectionContent";

const STAGE_DEFINITIONS = [
  {
    stageIndex: 0,
    layerLabel: "Layer 1 • Primer",
    fallbackName: "LatexShield",
    fallbackDescription:
      "Waterproof concrete primer that penetrates pores, improves adhesion, and builds the first moisture barrier.",
    dft: "150–200 µm DFT",
    matchers: ["latexshield", "latex shield", "latex-shield"],
  },
  {
    stageIndex: 1,
    layerLabel: "Layers 2–3 • Levelling",
    fallbackName: "BondShield",
    fallbackDescription:
      "Structural levelling coat blended with 5% LatexShield to fill pores, seal hairline cracks, and smooth the slab.",
    dft: "2,000–2,500 µm DFT",
    matchers: ["bondshield", "bond shield", "bond-shield"],
  },
  {
    stageIndex: 2,
    layerLabel: "Layers 4–5 • Membrane",
    fallbackName: "GumShield",
    fallbackDescription:
      "200% high-elasticity elastomeric membrane that bridges roof cracks and flexes with thermal slab movement.",
    dft: "200–300 µm DFT",
    matchers: ["gumshield", "gum shield", "gum-shield", "aquashield base"],
  },
  {
    stageIndex: 3,
    layerLabel: "Layers 6–7 • Top Coat",
    fallbackName: "PU AquaShield",
    fallbackDescription:
      "Solar-reflective, UV-stable, and anti-algae polyurethane topcoat for a cooler, watertight rooftop finish.",
    dft: "200–250 µm DFT",
    matchers: ["pu aqua shield", "pu-aqua-shield", "pu aquashield"],
  },
];

function normalizeKey(value: string): string {
  return value.toLowerCase().replace(/[\s-]+/g, "");
}

function findMatchingProduct(
  products: IPublishedProduct[],
  matchers: string[],
): IPublishedProduct | undefined {
  for (const matcher of matchers) {
    const normalizedMatcher = normalizeKey(matcher);
    const found = products.find((p) => {
      return (
        normalizeKey(p.name).includes(normalizedMatcher) ||
        normalizeKey(p.slug).includes(normalizedMatcher)
      );
    });
    if (found) return found;
  }
  return undefined;
}

export default async function WorkProcessSection() {
  let products: IPublishedProduct[] = [];

  try {
    const result = await getPublishedProducts({ page: 1, limit: 100 });
    products = result.data;
  } catch (error) {
    console.error("Failed to load specialty stage products:", error);
  }

  const stageProducts: StageProductCard[] = STAGE_DEFINITIONS.map((stage) => {
    const matched = findMatchingProduct(products, stage.matchers);
    return {
      stageIndex: stage.stageIndex,
      layerLabel: stage.layerLabel,
      name: matched?.name ?? stage.fallbackName,
      shortDescription:
        matched?.shortDescription?.trim() || stage.fallbackDescription,
      dft: stage.dft,
      href: matched?.slug
        ? `/products/${matched.slug}`
        : `/products?search=${encodeURIComponent(stage.fallbackName)}`,
      imageUrl: matched?.primaryImage?.url,
    };
  });

  return <WorkProcessSectionContent stageProducts={stageProducts} />;
}
