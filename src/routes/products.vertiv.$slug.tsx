import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { findVertivCatalogDetails } from "../lib/vertiv-specs";
import { vertivImages, vertivProducts } from "./products.vertiv.index";

export const Route = createFileRoute("/products/vertiv/$slug")({
  head: ({ params }) => {
    const product = vertivProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Vertiv UPS"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: VertivProductDetailPage,
});

function VertivProductDetailPage() {
  const { slug } = Route.useParams();
  const product = vertivProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "Custom kVA";
  const phase = product?.phase ?? "Single / Three Phase";
  const image = vertivImages[slug] ?? "/vertiv/liebert-ita2-5kva---40kva---image00.png";
  const variants =
    product && "variants" in product && product.variants
      ? product.variants.map((v) => ({
          name: `${title} — ${v}`,
          capacity: v,
          image,
          summary: "Configured with matching battery bank and runtime for your site load.",
        }))
      : undefined;

  const catalogDetails = findVertivCatalogDetails(slug, title);

  return (
    <ProductDetailView
      brandName="Vertiv"
      brandPath="/products/vertiv"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} configured to match your site's load profile and backup duration.`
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
      specs={
        catalogDetails?.specs ?? [
          ["Model Series", title],
          ["Capacity Range", capacity],
          ["Phase Configuration", phase],
          ["Topology", "True Double-Conversion Online (VFI-SS-111)"],
          [
            "Input Voltage / Frequency",
            phase.includes("Three")
              ? "380 / 400 / 415 VAC, 50/60 Hz"
              : "220 / 230 / 240 VAC, 50/60 Hz",
          ],
          ["Output Power Factor", "Up to 1.0 (Unity PF)"],
          ["Efficiency", "Up to 96%–97.5% (Double-Conversion) / 99% (ECO / Dynamic Online)"],
          ["Battery & Runtime", "Scalable VRLA / SMF or Lithium-Ion battery bank (custom runtime)"],
          ["Available Variants", variants ? variants.map((v) => v.capacity).join(", ") : capacity],
          [
            "Installation & Support",
            "Site survey, load-bank commissioning & 24/7 AMC by Powerforce",
          ],
        ]
      }
    />
  );
}
