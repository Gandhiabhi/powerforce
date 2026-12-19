import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import {
  staticStabilizerImages,
  staticStabilizerProducts,
} from "./products.static-stabilizer.index";

export const Route = createFileRoute("/products/static-stabilizer/$slug")({
  head: ({ params }) => {
    const product = staticStabilizerProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Static Voltage Stabilizer"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: StaticStabilizerDetailPage,
});

function StaticStabilizerDetailPage() {
  const { slug } = Route.useParams();
  const product = staticStabilizerProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "IGBT PWM Static Stabilizer";
  const phase = product?.phase ?? "DSP Controlled";
  const image = staticStabilizerImages[slug] ?? "/products/servo-stabilizers.jpg";

  return (
    <ProductDetailView
      brandName="Static Stabilizer"
      brandPath="/products/static-stabilizer"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} for ultra-fast solid-state voltage correction across critical industrial and commercial loads.`
      }
      about={
        product?.about ??
        `Engineered with direct AC-to-AC IGBT PWM buck-boost switching under dsPIC DSP control, ${title} eliminates mechanical wear while delivering ±1% voltage stability.`
      }
      features={product?.features ?? []}
      highlights={
        product?.highlights ?? [
          "IGBT PWM DSP topology with 20–30 ms voltage correction speed",
          "> 97% efficiency, ±1% output regulation & zero waveform distortion",
          "Site survey, kVA sizing, commissioning & AMC support by Powerforce",
        ]
      }
      whoShouldChoose={
        product?.whoShouldChoose ??
        "Ideal for CNC/laser machinery, medical equipment, laboratories, process industries, and printing units needing instant maintenance-free voltage regulation."
      }
      specs={
        product?.specs ?? [
          ["Product Line", title],
          ["Capacity", capacity],
          ["Topology", phase],
          ["Installation & Support", "Site survey, kVA sizing & AMC by Powerforce"],
        ]
      }
    />
  );
}
