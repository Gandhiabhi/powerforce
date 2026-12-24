import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { findVertivCatalogDetails } from "../lib/vertiv-specs";
import { vertivImages, vertivProducts } from "./products.vertiv.index";

const VERTIV_EXISTING_VARIANT_SLUGS: Record<string, Record<string, string>> = {
  "liebert-exl-s1": {
    "250–1100 kVA": "liebert-exl-s1-250-1100",
  },
  "vertiv-liebert-ita2": {
    "5–20 kVA (1Ph/3Ph)": "liebert-ita2-5-20-kva",
    "10 kVA": "liebert-ita2-10-kva",
  },
  "vertiv-powerups-9000": {
    "1250 kW (Modular 3-Phase)": "vertiv-powerups-9000-modular",
  },
  "liebert-apm": {
    "30–150 kW": "liebert-apm-30-150",
    "150–300 kW": "liebert-apm-150-300",
  },
  "liebert-gxt-mt-plus-cx": {
    "1–3 kVA": "liebert-gxt-mt-plus-1-3-kva",
    "6–10 kVA": "liebert-gxt-mt-plus-6-10-kva",
    "10–20 kVA": "liebert-gxt-mt-plus-20-kva",
  },
};

export function getVertivVariantSlug(parentSlug: string, variantLabel: string): string {
  const mapped = VERTIV_EXISTING_VARIANT_SLUGS[parentSlug]?.[variantLabel];
  if (mapped) return mapped;
  const suffix = variantLabel
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${parentSlug}-${suffix}`;
}

function resolveVertivRouteParam(slug: string) {
  const direct = vertivProducts.find((p) => p.slug === slug);
  if (direct) {
    return { product: direct, parent: undefined, matchedVariant: undefined };
  }
  for (const p of vertivProducts) {
    if ("variants" in p && Array.isArray(p.variants)) {
      const matched = p.variants.find((v) => getVertivVariantSlug(p.slug, v) === slug);
      if (matched) {
        return { product: p, parent: p, matchedVariant: matched };
      }
    }
  }
  return { product: undefined, parent: undefined, matchedVariant: undefined };
}

export const Route = createFileRoute("/products/vertiv/$slug")({
  head: ({ params }) => {
    const { product, matchedVariant } = resolveVertivRouteParam(params.slug);
    const title =
      matchedVariant && product
        ? `${product.name} — ${matchedVariant}`
        : (product?.name ?? "Vertiv UPS");
    return {
      meta: [
        {
          title: `${title} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: VertivProductDetailPage,
});

function VertivProductDetailPage() {
  const { slug } = Route.useParams();
  const { product, parent, matchedVariant } = resolveVertivRouteParam(slug);
  const title =
    matchedVariant && parent
      ? `${parent.name} — ${matchedVariant}`
      : (product?.name ?? slug.replace(/-/g, " "));
  const capacity = matchedVariant ?? product?.capacity ?? "Custom kVA";
  const phase = product?.phase ?? "Single / Three Phase";
  const image =
    vertivImages[slug] ??
    (parent ? vertivImages[parent.slug] : undefined) ??
    "/vertiv/liebert-ita2-5kva---40kva---image00.jpg";
  const parentImage = parent
    ? (vertivImages[parent.slug] ?? "/vertiv/liebert-ita2-5kva---40kva---image00.jpg")
    : image;
  const variants =
    product && "variants" in product && product.variants
      ? product.variants.map((v) => {
          const vSlug = getVertivVariantSlug(product.slug, v);
          return {
            slug: vSlug,
            name: `${product.name} — ${v}`,
            capacity: v,
            image: vertivImages[vSlug] ?? parentImage,
            summary: "Configured with matching battery bank and runtime for your site load.",
            to: `/products/vertiv/${vSlug}`,
          };
        })
      : undefined;

  const catalogDetails = findVertivCatalogDetails(parent?.slug ?? slug, parent?.name ?? title);
  const baseSpecs = catalogDetails?.specs ?? [
    ["Model Series", parent?.name ?? title],
    ["Capacity Range", capacity],
    ["Phase Configuration", phase],
    ["Topology", "True Double-Conversion Online (VFI-SS-111)"],
    [
      "Input Voltage / Frequency",
      phase.includes("Three") ? "380 / 400 / 415 VAC, 50/60 Hz" : "220 / 230 / 240 VAC, 50/60 Hz",
    ],
    ["Output Power Factor", "Up to 1.0 (Unity PF)"],
    ["Efficiency", "Up to 96%–97.5% (Double-Conversion) / 99% (ECO / Dynamic Online)"],
    ["Battery & Runtime", "Scalable VRLA / SMF or Lithium-Ion battery bank (custom runtime)"],
    ["Available Variants", variants ? variants.map((v) => v.capacity).join(", ") : capacity],
    ["Installation & Support", "Site survey, load-bank commissioning & 24/7 AMC by Powerforce"],
  ];
  const specs: Array<[string, string]> = matchedVariant
    ? [["Selected Model Rating", matchedVariant], ...baseSpecs]
    : baseSpecs;

  return (
    <ProductDetailView
      brandName={matchedVariant && parent ? `Vertiv / ${parent.name}` : "Vertiv"}
      brandPath={matchedVariant && parent ? `/products/vertiv/${parent.slug}` : "/products/vertiv"}
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        matchedVariant && parent
          ? `${matchedVariant} configuration of the ${parent.name}. ${parent.summary}`
          : (product?.summary ??
            `Powerforce supplies and supports ${title} configured to match your site's load profile and backup duration.`)
      }
      about={catalogDetails?.about || product?.summary}
      features={catalogDetails?.features}
      highlights={[
        "Authorized Vertiv / Liebert UPS supply across Ahmedabad & Gujarat",
        "Site survey, kVA/Ah sizing, installation & load-bank commissioning",
        "24/7 AMC, preventive maintenance & genuine battery replacement",
      ]}
      whoShouldChoose={`Ideal for organizations requiring reliable ${phase.toLowerCase()} power protection in the ${capacity} range—including server rooms, data centres, manufacturing lines, healthcare facilities, and commercial offices.`}
      variants={variants}
      specs={specs}
    />
  );
}
