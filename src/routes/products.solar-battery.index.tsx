import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const solarBatteryImages: Record<string, string> = {
  "tubular-flooded-solar": "/solar-battery/tubular-flooded-solar.jpg",
  "tubular-gel-solar": "/solar-battery/tubular-gel-solar.jpg",
};

export interface SolarBatteryProduct {
  slug: string;
  name: string;
  capacity: string;
  phase: string;
  summary: string;
  about: string;
  features: string[];
  specs: Array<[string, string]>;
}

export const solarBatteryProducts: SolarBatteryProduct[] = [
  {
    slug: "tubular-flooded-solar",
    name: "Exide Tubular Flooded Solar Batteries",
    capacity: "12V, 6V & 2V Ranges",
    phase: "Low-Maintenance Flooded",
    summary:
      "Torr Tubular positive plate solar batteries engineered for deep cyclic duty, fast recharge, and partial state of charge (PSOC) operation.",
    about:
      "Exide Tubular Flooded Solar Batteries combine time-tested Torr Tubular positive plates cast in 100-bar HADI pressure machines with low-antimony alloy spines and imported microporous ceramic vent plugs. Built to endure daily charge-discharge cycles in harsh SPV installations with ultra-low water topping-up requirements.",
    features: [
      "Time-tested Exide Torr Tubular Positive Plate with high-pressure HADI casting",
      "Available in 12V, 6V, and factory-filled/charged 2V modular cell ranges",
      "Intrinsically suited for daily deep-cyclic solar duty and PSOC operation",
      "Low-antimony alloy positive spine and ceramic vent plugs for ultra-low maintenance",
      "Fast recharge capability with high cyclic reliability and service life",
    ],
    specs: [
      ["Product Line", "Exide Tubular Flooded Solar Batteries"],
      ["Voltage Configurations", "12V, 6V & 2V modular cells"],
      ["Technology", "Torr Tubular Positive Plate (Low Maintenance Flooded)"],
      ["Casting Process", "100-bar High-Pressure HADI Casting"],
      ["Operating Profile", "Daily Deep Cyclic Duty / Partial State of Charge (PSOC)"],
      ["Maintenance", "Ultra-low water topping up via ceramic vent plugs"],
      ["Installation & Support", "Site survey, Ah sizing, commissioning & AMC by Powerforce"],
    ],
  },
  {
    slug: "tubular-gel-solar",
    name: "Exide Tubular Gel Solar Batteries",
    capacity: "Deep-Cycle Gel Range",
    phase: "Maintenance-Free Gel",
    summary:
      "Maintenance-free tubular gel solar batteries offering zero electrolyte spillage, high cycle longevity, and reliable daily solar storage.",
    about:
      "Exide Tubular Gel Solar Batteries pair tubular positive plate durability with immobilized gel electrolyte technology, eliminating regular water topping-up while delivering dependable energy storage across daily solar charge-discharge cycles and variable temperatures.",
    features: [
      "Maintenance-free tubular gel design with no regular water topping-up",
      "Engineered to withstand daily deep charge-discharge solar cycles",
      "High capability to operate under Partial State of Charge (PSOC) conditions",
      "Robust construction with imported microporous separators",
      "Additional fast-recharge capability for off-grid and hybrid solar systems",
    ],
    specs: [
      ["Product Line", "Exide Tubular Gel Solar Batteries"],
      ["Technology", "Maintenance-Free Tubular Gel"],
      ["Operating Profile", "Partial State of Charge (PSOC) & Deep Cyclic Duty"],
      ["Electrolyte", "Immobilized Gel (Zero Spillage)"],
      ["Recharge Profile", "Fast recharge capability for solar PV arrays"],
      ["Installation & Support", "Site survey, Ah sizing, commissioning & AMC by Powerforce"],
    ],
  },
];

export const Route = createFileRoute("/products/solar-battery/")({
  head: () => ({
    meta: [{ title: "Solar Batteries | Powerforce Energy Solution" }],
  }),
  component: SolarBatteryPage,
});

function SolarBatteryPage() {
  return (
    <Page
      title="Exide Solar Batteries"
      sub="Tubular Flooded, Tubular Gel, and AGM VRLA solar batteries engineered for reliable off-grid and hybrid PV storage."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {solarBatteryProducts.map((item) => {
          const img = solarBatteryImages[item.slug] ?? "/products/smf-batteries.jpg";
          return (
            <Link
              key={item.slug}
              to="/products/solar-battery/$slug"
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
