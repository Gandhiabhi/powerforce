import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import {
  ultraIsolationImages,
  ultraIsolationProducts,
} from "./products.ultra-isolation-transformers.index";

export const Route = createFileRoute("/products/ultra-isolation-transformers/$slug")({
  head: ({ params }) => {
    const product = ultraIsolationProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Ultra Isolation Transformer"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: UltraIsolationDetailPage,
});

function UltraIsolationDetailPage() {
  const { slug } = Route.useParams();
  const product = ultraIsolationProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "Custom kVA";
  const phase = product?.phase ?? "Ultra Isolation";
  const image = ultraIsolationImages[slug] ?? "/products/isolation-transformers.jpg";

  return (
    <ProductDetailView
      brandName="Ultra Isolation Transformers"
      brandPath="/products/ultra-isolation-transformers"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} configured for noise-sensitive critical equipment.`
      }
      about={
        product?.about ??
        `Multi-shielded ${title} delivering clean galvanic isolation, high common-mode attenuation, and stable neutral-ground reference.`
      }
      features={product?.features ?? []}
      highlights={
        product?.highlights ?? [
          "> 100 dB common-mode noise rejection & < 0.005 pF coupling",
          "Copper-wound with Class F/H insulation and CRGO core",
          "Site survey, sizing, installation & AMC by Powerforce",
        ]
      }
      whoShouldChoose={
        product?.whoShouldChoose ??
        "Ideal for CNC machinery, medical imaging systems, data centers, and sensitive laboratory equipment."
      }
      specs={
        product?.specs ?? [
          ["Product Line", title],
          ["Capacity", capacity],
          ["Configuration", phase],
          ["Installation & Support", "Site survey, kVA sizing & AMC by Powerforce"],
        ]
      }
    />
  );
}
