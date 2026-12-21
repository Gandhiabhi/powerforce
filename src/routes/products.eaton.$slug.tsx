import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { eatonImages, eatonProducts } from "./products.eaton.index";

export const Route = createFileRoute("/products/eaton/$slug")({
  head: ({ params }) => {
    const product = eatonProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Eaton UPS"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: EatonProductDetailPage,
});

function EatonProductDetailPage() {
  const { slug } = Route.useParams();
  const product = eatonProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "Custom kVA";
  const phase = product?.phase ?? "Single / Three Phase";
  const image = eatonImages[slug] ?? "/products/online-ups.jpg";

  return (
    <ProductDetailView
      brandName="Eaton"
      brandPath="/products/eaton"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} configured to match your site's load profile and backup duration.`
      }
      about={`${product?.summary ?? ""} Engineered by Eaton for ${phase.toLowerCase()} critical backup in the ${capacity} power range with intelligent battery management (ABM), remote monitoring, and full local support from Powerforce.`.trim()}
      features={[
        `Power Capacity: ${capacity} (${phase})`,
        "Advanced Battery Management (ABM) to extend VRLA/Lithium-Ion battery life",
        "High-efficiency power protection against sags, surges, spikes, and outages",
        "Intuitive LCD status interface with USB, RS-232, and optional SNMP network card",
        "Scalable external battery runtime modules for mission-critical workloads",
        "Backed by Powerforce site survey, commissioning, and 24/7 AMC in Gujarat",
      ]}
      highlights={[
        "Authorized Eaton UPS supply across Ahmedabad & Gujarat",
        "Site survey, kVA/Ah sizing, installation & load-bank commissioning",
        "24/7 AMC, preventive maintenance & genuine battery replacement",
      ]}
      whoShouldChoose={`Ideal for organizations requiring reliable ${phase.toLowerCase()} power protection—including server rooms, data centres, manufacturing lines, healthcare facilities, and commercial offices.`}
      specs={[
        ["Model Family", title],
        ["Category", capacity],
        ["Phase Configuration", phase],
        ["Topology", "Online Double-Conversion / Line-Interactive (model dependent)"],
        ["Input Voltage / Frequency", "220–240 VAC (1Ø) / 380–415 VAC (3Ø), 50/60 Hz"],
        ["Battery Management", "ABM (Advanced Battery Management) / Lithium-Ion compatible"],
        ["Communication & Monitoring", "LCD display, USB / RS-232, optional Network / SNMP card"],
        ["Installation & Support", "Site survey, load-bank commissioning & 24/7 AMC by Powerforce"],
      ]}
    />
  );
}
