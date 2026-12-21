import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { hitachiImages, hitachiProducts } from "./products.hitachi.index";

export const Route = createFileRoute("/products/hitachi/$slug")({
  head: ({ params }) => {
    const product = hitachiProducts.find((p) => p.slug === params.slug);
    const variant = hitachiProducts.flatMap((p) => p.variants).find((v) => v.slug === params.slug);
    return {
      meta: [
        {
          title: `${variant?.name ?? product?.name ?? "Hitachi Hi-Rel UPS"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: HitachiProductDetailPage,
});

function HitachiProductDetailPage() {
  const { slug } = Route.useParams();
  const product = hitachiProducts.find((p) => p.slug === slug);
  const parentCategory =
    product ?? hitachiProducts.find((p) => p.variants.some((v) => v.slug === slug));
  const matchedVariant = parentCategory?.variants.find((v) => v.slug === slug);

  const title = matchedVariant?.name ?? product?.name ?? slug.replace(/-/g, " ");
  const capacity = matchedVariant?.capacity ?? product?.capacity ?? "Custom kVA";
  const phase = parentCategory?.phase ?? "Single / Three Phase";
  const topology = parentCategory?.topology ?? "True Double-Conversion Online";
  const image =
    matchedVariant?.image ?? hitachiImages[slug] ?? "/hitachi/single-phase-industrial.jpg";
  const rawVariants = matchedVariant ? [matchedVariant] : product?.variants;
  const variants = rawVariants?.map((v) => ({
    ...v,
    to: `/products/hitachi/${v.slug}`,
  }));

  const summary =
    matchedVariant?.summary ??
    product?.summary ??
    `Powerforce supplies and supports ${title} configured to match your site's load profile and backup duration.`;
  const features = matchedVariant?.specs
    ? matchedVariant.specs.map(([k, v]) => `${k}: ${v}`)
    : rawVariants?.map((v) => `${v.name} (${v.capacity}): ${v.summary}`);

  return (
    <ProductDetailView
      brandName="Hitachi"
      brandPath="/products/hitachi"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={summary}
      about={`${summary} Engineered by Hitachi Hi-Rel Power Electronics with ${topology} architecture for mission-critical industrial and IT environments.`}
      features={features}
      highlights={[
        "Authorized Hitachi Hi-Rel UPS supply across Ahmedabad & Gujarat",
        "Site survey, kVA/Ah sizing, installation & load-bank commissioning",
        "24/7 AMC, preventive maintenance & genuine battery replacement",
      ]}
      whoShouldChoose={`Ideal for organizations requiring reliable ${phase.toLowerCase()} power protection in the ${capacity} range—including process plants, factories, server rooms, data centres, healthcare facilities, and commercial offices.`}
      variants={variants}
      specs={
        matchedVariant?.specs ?? [
          ["Model / Category", title],
          ["Capacity Range", capacity],
          ["Phase Configuration", phase],
          ["Topology / Technology", topology],
          [
            "Input Voltage / Frequency",
            phase.includes("1Ø–1Ø")
              ? "220 / 230 / 240 VAC, 50/60 Hz"
              : "380 / 400 / 415 VAC, 50/60 Hz",
          ],
          ["Control Architecture", "DSP-based digital control with IGBT PWM inverter"],
          [
            "Battery Compatibility",
            "VRLA / SMF, Tubular, Ni-Cd, or Lithium-Ion (custom Ah sizing)",
          ],
          [
            "Included Models",
            rawVariants ? rawVariants.map((v) => `${v.name} (${v.capacity})`).join(" • ") : title,
          ],
          [
            "Installation & Support",
            "Site survey, load-bank commissioning & 24/7 AMC by Powerforce",
          ],
        ]
      }
    />
  );
}
