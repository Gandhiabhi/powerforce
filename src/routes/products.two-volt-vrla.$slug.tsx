import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { twoVoltVrlaImages, twoVoltVrlaProducts } from "./products.two-volt-vrla.index";

export const Route = createFileRoute("/products/two-volt-vrla/$slug")({
  head: ({ params }) => {
    const product = twoVoltVrlaProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Two Volt VRLA"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: TwoVoltVrlaDetailPage,
});

function TwoVoltVrlaDetailPage() {
  const { slug } = Route.useParams();
  const product = twoVoltVrlaProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "2V VRLA Bank";
  const phase = product?.phase ?? "Maintenance-Free VRLA";
  const image = twoVoltVrlaImages[slug] ?? "/products/smf-batteries.jpg";

  return (
    <ProductDetailView
      brandName="Two Volt VRLA"
      brandPath="/products/two-volt-vrla"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} configured for high-reliability UPS, telecom, and solar storage.`
      }
      about={product?.about}
      features={product?.features}
      highlights={[
        "Authorized Exide VRLA battery supply across Ahmedabad & Gujarat",
        "Accurate Ah sizing & custom battery rack configurations",
        "Full installation, commissioning & AMC maintenance support",
      ]}
      whoShouldChoose={`Ideal for enterprise UPS banks, data centres, telecom shelters, and high-temperature solar installations requiring sealed maintenance-free VRLA reliability.`}
      specs={
        product?.specs ?? [
          ["Product Line", title],
          ["Capacity", capacity],
          ["Technology", phase],
          ["Installation & Support", "Site survey, Ah sizing & AMC by Powerforce"],
        ]
      }
    />
  );
}
