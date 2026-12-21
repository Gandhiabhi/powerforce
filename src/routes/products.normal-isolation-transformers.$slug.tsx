import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import {
  normalIsolationImages,
  normalIsolationProducts,
} from "./products.normal-isolation-transformers.index";

export const Route = createFileRoute("/products/normal-isolation-transformers/$slug")({
  head: ({ params }) => {
    const product = normalIsolationProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Normal Isolation Transformer"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: NormalIsolationDetailPage,
});

function NormalIsolationDetailPage() {
  const { slug } = Route.useParams();
  const product = normalIsolationProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "Custom kVA";
  const phase = product?.phase ?? "Galvanic Isolation";
  const image = normalIsolationImages[slug] ?? "/products/normal-isolation-transformers.jpg";

  return (
    <ProductDetailView
      brandName="Normal Isolation Transformers"
      brandPath="/products/normal-isolation-transformers"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} configured for safe mains separation and voltage matching.`
      }
      about={
        product?.about ??
        `Double-wound ${title} providing reliable galvanic separation, ground-fault isolation, and stable industrial distribution.`
      }
      features={product?.features ?? []}
      highlights={
        product?.highlights ?? [
          "Galvanic isolation between primary utility feeder and load circuit",
          "CRGO low-loss core with Class F/H insulated windings",
          "Site survey, sizing, installation & AMC by Powerforce",
        ]
      }
      whoShouldChoose={
        product?.whoShouldChoose ??
        "Ideal for industrial control panels, imported machinery, UPS bypass feeders, and commercial distribution."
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
