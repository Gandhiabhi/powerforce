import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Page, productCategories, productSlug } from "../components/site";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products | Powerforce Energy Solution" },
      { name: "description", content: "Our complete catalogue of power products." },
      { property: "og:title", content: "Products | Powerforce Energy Solution" },
      { property: "og:description", content: "Our complete catalogue of power products." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <Page title="Products" sub="Our complete catalogue of power products.">
      <div className="grid gap-7 lg:grid-cols-2">
        {productCategories.map((cat) => {
          const isBrandGrid = cat.items.length > 3;
          return (
            <article
              key={cat.slug}
              className="group animate-fade-up relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_12px_30px_-14px_rgba(15,23,42,0.09)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_18px_40px_-14px_rgba(14,116,214,0.18)] sm:grid sm:grid-cols-12"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-gradient-to-r from-primary via-sky-400 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Hardware visual bay */}
              <Link
                to={`/products/${cat.slug}` as "/products/ups"}
                className="flex items-center justify-center border-b border-slate-100 bg-white p-5 sm:col-span-5 sm:border-r sm:border-b-0"
              >
                <div className="relative aspect-square w-full max-w-[230px] overflow-hidden rounded-xl bg-white">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </Link>

              {/* Category details & subcategory index */}
              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <div className="mb-3 h-0.5 w-8 rounded-full bg-primary transition-all duration-300 group-hover:w-12" />
                  <Link
                    to={`/products/${cat.slug}` as "/products/ups"}
                    className="inline-flex items-center gap-1.5 text-xl font-bold tracking-tight text-slate-900 transition-colors hover:text-primary"
                  >
                    <span>{cat.name}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cat.description}</p>

                  <ul
                    className={`mt-5 grid gap-2 border-t border-slate-100 pt-4 ${
                      isBrandGrid ? "grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {cat.items.map((item) => (
                      <li key={item}>
                        <Link
                          to={`/products/${productSlug(item)}` as "/products/comtech"}
                          className="group/item flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 hover:border-primary/40 hover:bg-primary/5 hover:text-primary sm:text-[13px]"
                        >
                          <span className="leading-snug">{item}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-all duration-200 group-hover/item:translate-x-0.5 group-hover/item:text-primary" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    to="/quote"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-xs transition-all duration-200 hover:bg-primary focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Page>
  );
}
