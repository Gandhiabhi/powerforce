import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { apcImages, apcProducts } from "./products.schneider.index";

function resolveApcSlug(slug: string) {
  const direct = apcProducts.find((p) => p.slug === slug);
  if (direct) return { product: direct, variant: undefined };
  for (const p of apcProducts) {
    const v = p.variants?.find((item) => item.slug === slug);
    if (v) return { product: p, variant: v };
  }
  return { product: undefined, variant: undefined };
}

export const Route = createFileRoute("/products/schneider/$slug")({
  head: ({ params }) => {
    const { product, variant } = resolveApcSlug(params.slug);
    const title = variant?.name ?? product?.name ?? "Schneider Electric UPS";
    return {
      meta: [
        {
          title: `${title} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: ApcProductDetailPage,
});

function ApcProductDetailPage() {
  const { slug } = Route.useParams();
  const { product, variant } = resolveApcSlug(slug);
  const title = variant?.name ?? product?.name ?? slug.replace(/-/g, " ");
  const capacity = variant?.capacity ?? product?.capacity ?? "Custom kVA";
  const phase = product?.phase ?? "Single / Three Phase";
  const image = variant?.image ?? apcImages[slug] ?? "/products/online-ups.jpg";

  const features =
    variant?.features ??
    product?.features ??
    (product?.specs
      ? product.specs
          .filter(([k]) => k !== "Model" && k !== "Installation & Support")
          .map(([k, v]) => `${k}: ${v}`)
      : undefined);

  const variantCards = product?.variants?.map((v) => ({
    ...v,
    to: `/products/schneider/${v.slug}`,
  }));

  return (
    <ProductDetailView
      brandName={variant && product ? `Schneider Electric / ${product.name}` : "Schneider Electric"}
      brandPath={variant && product ? `/products/schneider/${product.slug}` : "/products/schneider"}
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        variant?.summary ??
        product?.summary ??
        `Powerforce supplies and supports ${title} configured to match your site's load profile and backup duration.`
      }
      about={
        variant?.about ??
        product?.about ??
        `Built for ${phase.toLowerCase()} critical power protection (${capacity}, ${product?.topology ?? "Double Conversion Online"}) with genuine battery support and lifecycle maintenance from Powerforce.`
      }
      features={features}
      highlights={
        product?.highlights ?? [
          "Authorized Schneider Electric UPS supply across Ahmedabad & Gujarat",
          "Site survey, kVA/Ah sizing, installation & load-bank commissioning",
          "24/7 AMC, preventive maintenance & genuine battery replacement",
        ]
      }
      whoShouldChoose={
        product?.whoShouldChoose ??
        `Ideal for organizations requiring reliable ${phase.toLowerCase()} power protection—including server rooms, data centres, network closets, healthcare facilities, and commercial offices.`
      }
      variants={variantCards}
      specs={
        variant?.specs ??
        product?.specs ?? [
          ["Model", title],
          ["Capacity", capacity],
          ["Phase", phase],
          [
            "Installation & Support",
            "Site survey, load-bank commissioning & 24/7 AMC by Powerforce",
          ],
        ]
      }
    />
  );
}
