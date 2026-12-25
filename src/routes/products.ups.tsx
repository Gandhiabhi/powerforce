import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, productCategories, productImages, productSlug, card } from "../components/site";

export const Route = createFileRoute("/products/ups")({
  head: () => ({
    meta: [
      { title: "UPS Systems | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Authorized supplier of Online UPS, line-interactive UPS, and industrial backup systems from Schneider Electric, Vertiv, Eaton, Hitachi, Comtech, and Luminous across Gujarat & India.",
      },
    ],
  }),
  component: CategoryPage,
});

function CategoryPage() {
  const category = productCategories.find((cat) => cat.slug === "ups");
  const items = category?.items ?? [];
  const defaultImage = category?.image ?? "/products/online-ups.jpg";

  return (
    <Page title="UPS" sub="Online, line-interactive & industrial backup systems.">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const slug = productSlug(item);
          const label = item === "Schneider" ? "Schneider Electric" : item;
          const logo = productImages[slug] ?? defaultImage;
          return (
            <Link
              key={item}
              to={`/products/${slug}` as "/products/comtech"}
              className={`${card} group flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md`}
            >
              <div>
                <div className="mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200/70 bg-white p-6">
                  <img
                    src={logo}
                    alt={`${label} logo`}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-lg font-bold text-foreground">{label}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Explore {label} models, capacities, and technical specifications from Powerforce.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                View {label} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-primary px-6 py-7 text-primary-foreground md:px-8">
        <div>
          <h3 className="text-xl font-bold">Need help choosing the right UPS?</h3>
          <p className="mt-1 text-sm text-primary-foreground/85">
            Share your load requirements with our Ahmedabad engineering desk for sizing and pricing.
          </p>
        </div>
        <Link
          to="/quote"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-sm"
        >
          Request a Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Page>
  );
}
