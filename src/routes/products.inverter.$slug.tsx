import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import {
  commonInverterFeatures,
  inverterImages,
  inverterProducts,
} from "./products.inverter.index";

export const Route = createFileRoute("/products/inverter/$slug")({
  head: ({ params }) => {
    const product = inverterProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Inverter Battery"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: InverterDetailPage,
});

function InverterDetailPage() {
  const { slug } = Route.useParams();
  const product = inverterProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "Tubular Inverter Battery";
  const phase = product?.warranty ?? "Exide Tubular";
  const image = inverterImages[slug] ?? "/products/tubular-batteries.jpg";

  return (
    <ProductDetailView
      brandName="Inverter Battery"
      brandPath="/products/inverter"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} for reliable residential, commercial, and office inverter backup.`
      }
      about={`${product?.summary ?? ""} Built with Exide Torr Tubular technology that seals active material inside polyester gauntlets and casts spines under 100-bar HADI pressure using low-antimony alloy—preventing shedding and anodic corrosion during deep cyclic inverter operation.`.trim()}
      features={commonInverterFeatures}
      highlights={[
        "Authorized Exide Tubular Inverter Battery supply in Ahmedabad & Gujarat",
        "Proper Ah sizing & matching inverter/UPS pairing for required backup hours",
        "Genuine warranty support, installation & replacement service",
      ]}
      whoShouldChoose={`Ideal for homes, retail shops, offices, clinics, and commercial setups experiencing frequent or prolonged power cuts that demand high-cyclic tubular battery endurance.`}
      specs={
        product?.specs ?? [
          ["Model", title],
          ["Segment", capacity],
          ["Warranty", phase],
          ["Installation & Support", "Supply, installation & warranty support by Powerforce"],
        ]
      }
    />
  );
}
