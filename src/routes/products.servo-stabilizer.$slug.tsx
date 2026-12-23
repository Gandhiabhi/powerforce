import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { servoStabilizerImages, servoStabilizerProducts } from "./products.servo-stabilizer.index";

export const Route = createFileRoute("/products/servo-stabilizer/$slug")({
  head: ({ params }) => {
    const directProduct = servoStabilizerProducts.find((p) => p.slug === params.slug);
    const parentOfVariant = !directProduct
      ? servoStabilizerProducts.find((p) => p.variants?.some((v) => v.slug === params.slug))
      : undefined;
    const matchedVariant = parentOfVariant?.variants?.find((v) => v.slug === params.slug);
    const title = matchedVariant?.name ?? directProduct?.name ?? "Servo Stabilizer";
    return {
      meta: [
        {
          title: `${title} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: ServoStabilizerDetailPage,
});

function ServoStabilizerDetailPage() {
  const { slug } = Route.useParams();
  const directProduct = servoStabilizerProducts.find((p) => p.slug === slug);
  const parentOfVariant = !directProduct
    ? servoStabilizerProducts.find((p) => p.variants?.some((v) => v.slug === slug))
    : undefined;
  const matchedVariant = parentOfVariant?.variants?.find((v) => v.slug === slug);
  const product = directProduct ?? parentOfVariant;

  const title = matchedVariant?.name ?? product?.name ?? slug.replace(/-/g, " ");
  const capacity = matchedVariant?.capacity ?? product?.capacity ?? "Three-Phase Servo Stabilizer";
  const phase = product?.phase ?? "415 V AC ±1% Output";
  const image =
    matchedVariant?.image ??
    (product ? servoStabilizerImages[product.slug] : undefined) ??
    servoStabilizerImages[slug] ??
    "/products/servo-stabilizers.jpg";

  const variantCards = product?.variants?.map((v) => ({
    ...v,
    to: v.slug ? `/products/servo-stabilizer/${v.slug}` : undefined,
  }));

  return (
    <ProductDetailView
      brandName={
        matchedVariant && parentOfVariant
          ? `Servo Stabilizer / ${parentOfVariant.name}`
          : "Servo Stabilizer"
      }
      brandPath={
        matchedVariant && parentOfVariant
          ? `/products/servo-stabilizer/${parentOfVariant.slug}`
          : "/products/servo-stabilizer"
      }
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        matchedVariant?.summary ??
        product?.summary ??
        `Powerforce supplies and supports ${title} for precision three-phase industrial and commercial voltage regulation.`
      }
      about={
        matchedVariant && parentOfVariant
          ? `${matchedVariant.name} (${matchedVariant.capacity}) is part of the ${parentOfVariant.name} series. ${parentOfVariant.about}`
          : (product?.about ??
            `Powerforce configures and supports ${title} to protect industrial machinery and process lines against utility voltage fluctuations.`)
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
      variants={variantCards}
      specs={
        matchedVariant?.specs ??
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
