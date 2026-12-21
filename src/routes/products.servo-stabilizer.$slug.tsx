import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { servoStabilizerImages, servoStabilizerProducts } from "./products.servo-stabilizer.index";

export const Route = createFileRoute("/products/servo-stabilizer/$slug")({
  head: ({ params }) => {
    const product = servoStabilizerProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Servo Stabilizer"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: ServoStabilizerDetailPage,
});

function ServoStabilizerDetailPage() {
  const { slug } = Route.useParams();
  const product = servoStabilizerProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "Three-Phase Servo Stabilizer";
  const phase = product?.phase ?? "415 V AC ±1% Output";
  const image = servoStabilizerImages[slug] ?? "/products/servo-stabilizers.jpg";

  return (
    <ProductDetailView
      brandName="Servo Stabilizer"
      brandPath="/products/servo-stabilizer"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} for precision three-phase industrial and commercial voltage regulation.`
      }
      about={
        product?.about ??
        `Powerforce configures and supports ${title} to protect industrial machinery and process lines against utility voltage fluctuations.`
      }
      features={product?.features ?? []}
      highlights={
        product?.highlights ?? [
          "±1% regulated 415 V AC three-phase output stability",
          "Plug-in microprocessor LCD control & comprehensive fault protection",
          "Site survey, kVA sizing, installation & AMC support across Gujarat",
        ]
      }
      whoShouldChoose={
        product?.whoShouldChoose ??
        "Ideal for factories, CNC machining centers, process plants, laboratories, and commercial facilities requiring consistent three-phase voltage regulation."
      }
      variants={product?.variants}
      specs={
        product?.specs ?? [
          ["Product Line", title],
          ["Cooling & Rating", capacity],
          ["Output", phase],
          ["Installation & Support", "Site survey, kVA sizing & AMC by Powerforce"],
        ]
      }
    />
  );
}
