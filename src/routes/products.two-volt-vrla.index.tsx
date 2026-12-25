import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const twoVoltVrlaImages: Record<string, string> = {
  "agm-vrla-solar": "/two-volt-vrla/agm-vrla-solar.jpg",
};

export interface TwoVoltVrlaProduct {
  slug: string;
  name: string;
  capacity: string;
  phase: string;
  summary: string;
  about: string;
  features: string[];
  specs: Array<[string, string]>;
}

export const twoVoltVrlaProducts: TwoVoltVrlaProduct[] = [
  {
    slug: "agm-vrla-solar",
    name: "Exide AGM VRLA Solar Batteries",
    capacity: "Sealed VRLA Range",
    phase: "Maintenance-Free AGM VRLA",
    summary:
      "Non-spillable sealed maintenance-free Absorptive Glass Mat (AGM) VRLA batteries designed for tropicalized high-temperature operation.",
    about:
      "Developed through Exide's R&D and technical collaboration with Shin-Kobe Electric Machinery Co. (Japan), Exide AGM VRLA Solar Batteries feature non-spillable Absorptive Glass Mat construction, high-temperature corrosion-resistant alloys, low self-discharge, and strong deep-discharge recovery.",
    features: [
      "Non-spillable Sealed Maintenance-Free VRLA with Absorptive Glass Mat (AGM)",
      "Superior high-temperature corrosion-resistant alloy for tropical conditions",
      "Enhanced active surface area for high charge acceptance and low self-discharge",
      "Superior charge retention and recovery from deep discharge",
      "Suited for high-temperature Partial State of Charge (PSOC) operation",
    ],
    specs: [
      ["Product Line", "Exide AGM VRLA Solar Batteries"],
      ["Technology", "Sealed Maintenance-Free AGM VRLA"],
      ["Grid Alloy", "High-Temperature Corrosion-Resistant Alloy"],
      ["Self-Discharge", "Low self-discharge with high cyclic service life"],
      ["Operating Profile", "High-temperature PSOC & tropicalized installations"],
      ["Installation & Support", "Site survey, Ah sizing, commissioning & AMC by Powerforce"],
    ],
  },
];

export const Route = createFileRoute("/products/two-volt-vrla/")({
  head: () => ({
    meta: [
      { title: "Two Volt VRLA Batteries | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Exide 2V VRLA high-capacity AGM & Gel industrial battery banks for telecom, substations, and large UPS installations.",
      },
    ],
  }),
  component: TwoVoltVrlaPage,
});

function TwoVoltVrlaPage() {
  return (
    <Page
      title="Two Volt VRLA"
      sub="Sealed maintenance-free AGM VRLA battery systems engineered for mission-critical UPS, solar, and telecom backup."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {twoVoltVrlaProducts.map((item) => {
          const img = twoVoltVrlaImages[item.slug] ?? "/products/smf-batteries.jpg";
          return (
            <Link
              key={item.slug}
              to="/products/two-volt-vrla/$slug"
              params={{ slug: item.slug }}
              className={`${card} group flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md`}
            >
              <div>
                <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                  <img
                    src={img}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {item.capacity}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                    {item.phase}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-foreground">{item.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.summary}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                View product <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </Page>
  );
}
