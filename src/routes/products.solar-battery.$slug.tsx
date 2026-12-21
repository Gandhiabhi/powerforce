import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { solarBatteryImages, solarBatteryProducts } from "./products.solar-battery.index";

export const Route = createFileRoute("/products/solar-battery/$slug")({
  head: ({ params }) => {
    const product = solarBatteryProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Solar Battery"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: SolarBatteryDetailPage,
});

function SolarBatteryDetailPage() {
  const { slug } = Route.useParams();
  const product = solarBatteryProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "Solar Battery Bank";
  const phase = product?.phase ?? "Deep-Cycle Solar";
  const image = solarBatteryImages[slug] ?? "/products/smf-batteries.jpg";

  return (
    <ProductDetailView
      brandName="Solar Battery"
      brandPath="/products/solar-battery"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} sized for your solar array and backup runtime.`
      }
      about={product?.about}
      features={product?.features}
      highlights={[
        "Authorized Exide Solar Battery supply across Ahmedabad & Gujarat",
        "Accurate Ah bank sizing for off-grid, hybrid, and microgrid solar PV",
        "Complete rack supply, installation & AMC maintenance support",
      ]}
      whoShouldChoose={`Ideal for residential rooftop solar, commercial microgrids, telecom towers, rural electrification, and hybrid inverter installations requiring dependable ${phase.toLowerCase()} cyclic storage.`}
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
