import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { smfImages, smfProducts } from "./products.smf.index";

export const Route = createFileRoute("/products/smf/$slug")({
  head: ({ params }) => {
    const product = smfProducts.find((p) => p.slug === params.slug);
    const variant = smfProducts.flatMap((p) => p.variants).find((v) => v.slug === params.slug);
    return {
      meta: [
        {
          title: `${variant?.name ?? product?.name ?? "Exide SMF Battery"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: SmfProductDetailPage,
});

function SmfProductDetailPage() {
  const { slug } = Route.useParams();
  const product = smfProducts.find((p) => p.slug === slug);
  const parentSeries = product ?? smfProducts.find((p) => p.variants.some((v) => v.slug === slug));
  const matchedVariant = parentSeries?.variants.find((v) => v.slug === slug);

  const title = matchedVariant?.name ?? product?.name ?? slug.replace(/-/g, " ");
  const capacity = matchedVariant?.capacity ?? product?.capacity ?? "SMF VRLA Battery";
  const phase = parentSeries?.phase ?? "12V SMF VRLA";
  const image =
    matchedVariant?.image ?? smfImages[parentSeries?.slug ?? slug] ?? "/products/smf-batteries.jpg";
  const rawVariants = matchedVariant ? [matchedVariant] : product?.variants;
  const variants = rawVariants?.map((v) => ({
    ...v,
    to: `/products/smf/${v.slug}`,
  }));

  const summary =
    matchedVariant?.summary ??
    product?.summary ??
    `Powerforce supplies and supports ${title} configured for reliable UPS and data center backup.`;

  return (
    <ProductDetailView
      brandName="SMF"
      brandPath="/products/smf"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={summary}
      about={parentSeries?.about}
      features={parentSeries?.features}
      highlights={[
        "Authorized Exide SMF VRLA battery supply across Ahmedabad & Gujarat",
        "Accurate Ah bank sizing, custom battery racks & commissioning",
        "Full warranty support, impedance testing & AMC maintenance",
      ]}
      whoShouldChoose="Ideal for Online UPS banks, enterprise data centers, server rooms, healthcare diagnostics, telecom shelters, and commercial backup systems."
      variants={variants}
      specs={
        matchedVariant?.specs ??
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
