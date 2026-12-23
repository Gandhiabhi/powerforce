import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { apcImages, apcProducts } from "./products.apc.index";

export const Route = createFileRoute("/products/apc/$slug")({
  head: ({ params }) => {
    const product = apcProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Schneider Electric UPS"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: ApcProductDetailPage,
});

function ApcProductDetailPage() {
  const { slug } = Route.useParams();
  const product = apcProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "Custom kVA";
  const phase = product?.phase ?? "Single / Three Phase";
  const image = apcImages[slug] ?? "/products/online-ups.jpg";

  const features = product?.specs
    ? product.specs
        .filter(([k]) => k !== "Model" && k !== "Installation & Support")
        .map(([k, v]) => `${k}: ${v}`)
    : undefined;

  return (
    <ProductDetailView
      brandName="Schneider Electric"
      brandPath="/products/apc"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} configured to match your site's load profile and backup duration.`
      }
      about={`${product?.summary ?? ""} Built for ${phase.toLowerCase()} critical power protection (${capacity}, ${product?.topology ?? "Online / Line-Interactive"}) with genuine APC replacement battery support and lifecycle maintenance from Powerforce.`.trim()}
      features={features}
      highlights={[
        "Authorized Schneider Electric UPS supply across Ahmedabad & Gujarat",
        "Site survey, kVA/Ah sizing, installation & load-bank commissioning",
        "24/7 AMC, preventive maintenance & genuine APC RBC battery replacement",
      ]}
      whoShouldChoose={`Ideal for organizations requiring reliable ${phase.toLowerCase()} power protection—including server rooms, data centres, network closets, healthcare facilities, and commercial offices.`}
      specs={
        product?.specs ?? [
          ["Model", title],
          ["Capacity", capacity],
          ["Phase", phase],
          [
            "Installation & Support",
            "Site survey, load-bank commissioning & 24/7 AMC by Powerforce",
          ],
        ]
      }
    />
  );
}
