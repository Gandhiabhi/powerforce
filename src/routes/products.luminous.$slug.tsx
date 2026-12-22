import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { luminousImages, luminousProducts } from "./products.luminous.index";

export const Route = createFileRoute("/products/luminous/$slug")({
  head: ({ params }) => {
    const product = luminousProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Luminous UPS"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: LuminousProductDetailPage,
});

function LuminousProductDetailPage() {
  const { slug } = Route.useParams();
  const product = luminousProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "Custom kVA";
  const phase = product?.phase ?? "Single / Three Phase";

  return (
    <ProductDetailView
      brandName="Luminous"
      brandPath="/products/luminous"
      title={title}
      capacity={capacity}
      phase={phase}
      image={luminousImages[slug] ?? "/products/online-ups.jpg"}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} configured to match your site's load profile and backup duration.`
      }
      about={product?.about}
      features={product?.features}
      highlights={[
        "Authorized Luminous UPS supply across Ahmedabad & Gujarat",
        "Site survey, kVA/Ah sizing, installation & commissioning",
        "24/7 AMC, preventive maintenance & battery bank support",
      ]}
      whoShouldChoose={`Ideal for organizations requiring reliable ${phase.toLowerCase()} power protection in the ${capacity} range—including offices, server closets, labs, clinics, and enterprise facilities.`}
      specs={
        product?.specs ?? [
          ["Model", title],
          ["Capacity", capacity],
          ["Phase", phase],
          ["Installation & Support", "Site survey, commissioning & 24/7 AMC by Powerforce"],
        ]
      }
    />
  );
}
