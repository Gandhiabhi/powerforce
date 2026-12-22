import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { smfImages, smfProducts } from "./products.smf.index";

export const Route = createFileRoute("/products/smf/$slug")({
  head: ({ params }) => {
    const product = smfProducts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: `${product?.name ?? "Exide SMF Battery"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: SmfProductDetailPage,
});

function SmfProductDetailPage() {
  const { slug } = Route.useParams();
  const product = smfProducts.find((p) => p.slug === slug);
  const title = product?.name ?? slug.replace(/-/g, " ");
  const capacity = product?.capacity ?? "SMF VRLA Battery";
  const phase = product?.phase ?? "12V SMF VRLA";
  const image = smfImages[slug] ?? "/products/smf-batteries.jpg";

  return (
    <ProductDetailView
      brandName="SMF"
      brandPath="/products/smf"
      title={title}
      capacity={capacity}
      phase={phase}
      image={image}
      summary={
        product?.summary ??
        `Powerforce supplies and supports ${title} configured for reliable UPS and data center backup.`
      }
      about={product?.about}
      features={product?.features}
      highlights={[
        "Authorized Exide SMF VRLA battery supply across Ahmedabad & Gujarat",
        "Accurate Ah bank sizing, custom battery racks & commissioning",
        "Full warranty support, impedance testing & AMC maintenance",
      ]}
      whoShouldChoose="Ideal for Online UPS banks, enterprise data centers, server rooms, healthcare diagnostics, telecom shelters, and commercial backup systems."
      variants={product?.variants}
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
