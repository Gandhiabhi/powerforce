import { Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react";
import { QuoteForm } from "../routes/quote";

export interface ProductVariantCard {
  slug?: string | undefined;
  name: string;
  capacity: string;
  image: string;
  summary: string;
  to?: string | undefined;
}

export interface ProductDetailProps {
  brandName: string;
  brandPath: string;
  title: string;
  capacity: string;
  phase: string;
  image: string;
  summary: string;
  about?: string | undefined;
  features?: string[] | undefined;
  highlights: string[];
  whoShouldChoose: string;
  variants?: ProductVariantCard[] | undefined;
  specs: Array<[string, string]>;
}

function groupSpecs(specs: Array<[string, string]>) {
  const general: Array<[string, string]> = [];
  const input: Array<[string, string]> = [];
  const output: Array<[string, string]> = [];
  const battery: Array<[string, string]> = [];
  const physicalAndFeatures: Array<[string, string]> = [];
  const support: Array<[string, string]> = [];

  for (const [param, val] of specs) {
    const p = param.toLowerCase();
    if (/support|warranty|installation|maintenance/.test(p)) {
      support.push([param, val]);
    } else if (/input|thdi|power factor|pf|frequency/.test(p) && !/output/.test(p)) {
      input.push([param, val]);
    } else if (/output|rated power|efficiency|crest|regulation|wiring/.test(p)) {
      output.push([param, val]);
    } else if (/battery|runtime|dc|charger|charging/.test(p)) {
      battery.push([param, val]);
    } else if (
      /height|width|depth|weight|dimension|ambient|enclosure|cable|communication|monitoring|feature|application|protection|redundancy|reliability|industrial/.test(
        p,
      )
    ) {
      physicalAndFeatures.push([param, val]);
    } else {
      general.push([param, val]);
    }
  }

  return [
    { category: "GENERAL", rows: general },
    { category: "INPUT", rows: input },
    { category: "OUTPUT", rows: output },
    { category: "BATTERY", rows: battery },
    { category: "PHYSICAL & FEATURES", rows: physicalAndFeatures },
    { category: "SUPPORT", rows: support },
  ].filter((b) => b.rows.length > 0);
}

export function ProductDetailView({
  brandName,
  brandPath,
  title,
  capacity,
  phase,
  image,
  summary,
  about,
  features,
  highlights,
  whoShouldChoose,
  variants,
  specs,
}: ProductDetailProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>{" "}
          /{" "}
          <Link to="/products" className="hover:text-primary">
            Products
          </Link>{" "}
          /{" "}
          <Link to={brandPath} className="hover:text-primary">
            {brandName}
          </Link>{" "}
          / <span className="font-medium text-foreground">{title}</span>
        </div>
        <Link
          to={brandPath}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to {brandName} Products
        </Link>
      </div>

      <section className="grid items-start gap-8 rounded-2xl border border-slate-200 bg-slate-100 px-6 py-6 shadow-sm md:px-10 md:py-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-5 pt-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <span>{capacity}</span>
            <span>•</span>
            <span>{phase}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h1>
          <div className="overflow-hidden rounded-xl border bg-white p-4">
            <img src={image} alt={title} className="mx-auto h-52 w-auto object-contain" />
          </div>
          <p className="leading-relaxed text-muted-foreground">{summary}</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="tel:+919825837732"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 text-primary" /> Call +91 98258 37732
            </a>
          </div>
        </div>

        <div id="quote">
          <QuoteForm />
        </div>
      </section>

      <section className="max-w-4xl space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">About {title}</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{about ?? summary}</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Who should choose {title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{whoShouldChoose}</p>
        </div>
        {features && features.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-foreground">Key Features &amp; Benefits</h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-3 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {variants && variants.length > 0 && (
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Available Variant Models</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Capacities and configurations available for {title}.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {variants.map((variant) => {
              const inner = (
                <>
                  <div>
                    <div className="mb-3 aspect-[4/3] w-full overflow-hidden rounded-lg bg-white">
                      <img
                        src={variant.image}
                        alt={variant.name}
                        loading="lazy"
                        className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {variant.capacity}
                    </div>
                    <h3 className="mt-1 font-semibold text-foreground">{variant.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{variant.summary}</p>
                  </div>
                  <span className="mt-3 text-xs font-semibold text-primary hover:underline">
                    {variant.to ? "View model →" : "Request price →"}
                  </span>
                </>
              );

              return variant.to ? (
                <Link
                  key={variant.name}
                  to={variant.to}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  {inner}
                </Link>
              ) : (
                <a
                  key={variant.name}
                  href="#quote"
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  {inner}
                </a>
              );
            })}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Technical Specifications</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Key electrical, topology, and support parameters for {title}.
            </p>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {capacity}
          </span>
        </div>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <tbody>
                {groupSpecs(specs).map((group) =>
                  group.rows.map(([param, val], idx) => (
                    <tr
                      key={`${group.category}-${param}`}
                      className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/80"}
                    >
                      {idx === 0 && (
                        <th
                          rowSpan={group.rows.length}
                          scope="rowgroup"
                          className="w-44 border-b border-white/25 bg-primary px-4 py-3 text-center align-middle text-xs font-bold uppercase tracking-wider text-primary-foreground"
                        >
                          {group.category}
                        </th>
                      )}
                      <td className="w-1/3 border border-slate-200 px-4 py-2.5 text-center font-medium text-foreground">
                        {param}
                      </td>
                      <td className="border border-slate-200 px-4 py-2.5 text-center text-muted-foreground">
                        {val}
                      </td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="space-y-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-foreground">Which {title} do I need?</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: "1",
              heading: "List your equipment",
              desc: "Note every critical device the UPS must protect.",
            },
            {
              step: "2",
              heading: "Add up the load",
              desc: "Total the watts or kVA requirement of those devices.",
            },
            {
              step: "3",
              heading: "Choose backup time",
              desc: "Decide how many minutes or hours of runtime you need.",
            },
            {
              step: "4",
              heading: "Send it to us",
              desc: "Our engineers confirm the exact model, battery bank, and price.",
            },
          ].map((s) => (
            <div key={s.step} className="space-y-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {s.step}
              </div>
              <h3 className="font-semibold text-foreground">{s.heading}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Where {title} is used</h2>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            "Offices & IT",
            "Server Rooms",
            "Factories & Plants",
            "Healthcare",
            "Banks & BFSI",
            "Data Centres",
          ].map((app) => (
            <div
              key={app}
              className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-center text-sm font-medium text-foreground"
            >
              {app}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Support for your {title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">Related services and products</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "UPS Installation", desc: "Setup and commissioning", to: "/services" },
            { title: "UPS AMC", desc: "Annual maintenance contracts", to: "/services" },
            {
              title: "UPS Batteries",
              desc: "SMF, VRLA & Lithium-Ion banks",
              to: "/products/battery",
            },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary/40"
            >
              <div className="font-semibold text-foreground">{item.title}</div>
              <div className="mt-1 text-xs text-muted-foreground">{item.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-4xl space-y-5">
        <h2 className="text-2xl font-bold text-foreground">Questions about {title}</h2>
        <div className="space-y-4">
          {[
            {
              q: `Which ${title} capacity do I need?`,
              a: "It depends on your connected load (kW/kVA) and required backup time. Share your equipment list in the quote form above and our team will size it for you.",
            },
            {
              q: "Do you handle installation and commissioning?",
              a: "Yes. Our Ahmedabad engineering team handles site survey, installation, load-bank testing, and commissioning across Gujarat and India.",
            },
            {
              q: "Do you offer Annual Maintenance Contracts (AMC)?",
              a: "Yes. We provide comprehensive and non-comprehensive AMC, preventive maintenance, and 24/7 breakdown support.",
            },
          ].map((faq) => (
            <div key={faq.q} className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="font-semibold text-foreground">{faq.q}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
