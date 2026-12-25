import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const inverterImages: Record<string, string> = {
  "exide-inva-gold": "/inverter/exide-inva-gold.jpg",
  "exide-el-ultra": "/inverter/exide-el-ultra.png",
  "exide-home-invatubular": "/inverter/exide-home-invatubular.jpg",
  "exide-home-invamaster": "/inverter/exide-home-invamaster.jpg",
  "exide-home-invazen": "/inverter/exide-home-invazen.jpg",
  "exide-home-invamagic": "/inverter/exide-home-invamagic.jpg",
  "exide-powerbox": "/inverter/exide-powerbox.png",
  "exide-tubemaster": "/inverter/exide-tubemaster.jpg",
  "exide-inva-plus-tubular": "/inverter/exide-inva-plus-tubular.jpg",
  "exide-invahomz": "/inverter/exide-invahomz.jpg",
  "exide-inva-king": "/inverter/exide-inva-king.jpg",
  "exide-insta-brite": "/inverter/exide-insta-brite.jpg",
  "exide-invabrite-tubular": "/inverter/exide-invabrite-tubular.jpg",
  "exide-invazest": "/inverter/exide-invazest.jpg",
};

export interface InverterProduct {
  slug: string;
  name: string;
  warranty: string;
  capacity: string;
  summary: string;
  specs: Array<[string, string]>;
}

const commonInverterFeatures = [
  "Torr Tubular technology with 100-bar high-pressure HADI spine casting",
  "Polyester gauntlet active-material sealing prevents shedding and corrosion",
  "Low-antimony lead alloy with selenium, copper, tin & arsenic for anodic corrosion protection",
  "Designed for high cyclic inverter duty during frequent and prolonged outages",
];

export const inverterProducts: InverterProduct[] = [
  {
    slug: "exide-inva-gold",
    name: "Exide Inva Gold",
    warranty: "36 / 48 Month Warranty (FOC)",
    capacity: "Tubular Inverter Battery",
    summary:
      "High-durability Torr Tubular inverter battery with 36 or 48 months free-of-cost warranty for dependable home and office backup.",
    specs: [
      ["Model", "Exide Inva Gold"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "36 / 48 Months (FOC)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-el-ultra",
    name: "Exide EL Ultra",
    warranty: "72 Month Warranty (54M FOC + 18M Pro-rata)",
    capacity: "Tubular Inverter Battery",
    summary:
      "Long-life tubular inverter battery backed by a 72-month warranty (54 months FOC + 18 months pro-rata) for heavy backup needs.",
    specs: [
      ["Model", "Exide EL Ultra"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "72 Months (54M FOC + 18M Pro-rata)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-home-invatubular",
    name: "Exide Home InvaTubular",
    warranty: "66 Month Warranty (48M FOC + 18M Pro-rata)",
    capacity: "Tubular Inverter Battery",
    summary:
      "Flagship home tubular inverter battery with 66-month warranty engineered for frequent, extended power cuts.",
    specs: [
      ["Model", "Exide Home InvaTubular"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "66 Months (48M FOC + 18M Pro-rata)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-home-invamaster",
    name: "Exide Home InvaMaster",
    warranty: "60 Month Warranty (36M FOC + 24M Pro-rata)",
    capacity: "Tubular Inverter Battery",
    summary:
      "Rugged tall tubular inverter battery offering 60 months total warranty and consistent deep-discharge recovery.",
    specs: [
      ["Model", "Exide Home InvaMaster"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "60 Months (36M FOC + 24M Pro-rata)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-home-invazen",
    name: "Exide Home InvaZen",
    warranty: "48–60 Month Warranty (Model Dependent)",
    capacity: "Tubular Inverter Battery",
    summary:
      "Reliable tubular inverter battery built for residential and small-office inverter systems with 48 to 60 months warranty.",
    specs: [
      ["Model", "Exide Home InvaZen"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "48–60 Months (Depending on Model)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-home-invamagic",
    name: "Exide Home InvaMagic",
    warranty: "48 Month Warranty (30M FOC + 18M Pro-rata)",
    capacity: "80 – 200 Ah @ C20",
    summary:
      "Versatile range available in Short Tubular, Tall Tubular, and Jumbo Tubular footprints from 80 Ah to 200 Ah.",
    specs: [
      ["Model", "Exide Home InvaMagic"],
      ["Capacity Range", "80, 100, 120, 130, 135, 150, 180 & 200 Ah @ C20"],
      ["Formats", "Short Tubular (MGST), Tall Tubular (MGTT), Jumbo Tubular (MGJT)"],
      ["Warranty", "48 Months (30M FOC + 18M Pro-rata / 24+24 on select models)"],
      ["Dimensions (Tall 150/200Ah)", "500 x 189 x 412 mm (56.8 / 62.5 kg filled)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-powerbox",
    name: "Exide PowerBox",
    warranty: "18–36 Month Warranty (18M FOC + Extended)",
    capacity: "Tubular Inverter Battery",
    summary:
      "Compact, economical tubular inverter battery with up to 36 months warranty for everyday backup applications.",
    specs: [
      ["Model", "Exide PowerBox"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "18–36 Months (18M FOC + up to 18M Extended FOC)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-tubemaster",
    name: "Exide Tubemaster",
    warranty: "54 Month Warranty (36M FOC + 18M Pro-rata)",
    capacity: "Tubular Inverter Battery",
    summary:
      "Heavy-duty tubular inverter battery featuring 54-month warranty and high resistance to extreme operating temperatures.",
    specs: [
      ["Model", "Exide Tubemaster"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "54 Months (36M FOC + 18M Pro-rata)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-inva-plus-tubular",
    name: "Exide Inva Plus Tubular",
    warranty: "42 Month Warranty (24M FOC + 18M Pro-rata)",
    capacity: "100 – 150 Ah @ C20",
    summary:
      "Proven tubular inverter battery available in 100 Ah, 135 Ah, and 150 Ah Short/Tall configurations.",
    specs: [
      ["Model", "Exide Inva Plus Tubular"],
      ["Capacity Range", "100, 135 & 150 Ah @ C20 (IPST1000 / IPST1350 / IPTT1500 / IPST1500)"],
      ["Warranty", "42 Months (24M FOC + 18M Pro-rata)"],
      ["Dimensions (Tall 150Ah)", "455 x 215 x 485 mm (52 kg filled)"],
      ["Dimensions (Short 100–150Ah)", "555 x 250 x 350 mm (46–52 kg filled)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-invahomz",
    name: "Exide INVAHOMZ",
    warranty: "48 Month Warranty (24M FOC + 24M Pro-rata)",
    capacity: "Tubular Inverter Battery",
    summary:
      "Low-maintenance tubular inverter battery built for residential backup with 48 months total warranty.",
    specs: [
      ["Model", "Exide INVAHOMZ"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "48 Months (24M FOC + 24M Pro-rata)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-inva-king",
    name: "Exide Inva King",
    warranty: "42 Month Warranty (21M FOC + 21M Pro-rata)",
    capacity: "Tubular Inverter Battery",
    summary:
      "Dependable tubular inverter battery delivering high cyclic life and 42 months warranty coverage.",
    specs: [
      ["Model", "Exide Inva King"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "42 Months (21M FOC + 21M Pro-rata)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-insta-brite",
    name: "Exide Insta Brite",
    warranty: "36 Month Warranty (18M FOC + 18M Pro-rata)",
    capacity: "Tubular Inverter Battery",
    summary:
      "Cost-effective tubular inverter battery with 36-month warranty for reliable backup in homes and shops.",
    specs: [
      ["Model", "Exide Insta Brite"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "36 Months (18M FOC + 18M Pro-rata)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-invabrite-tubular",
    name: "Exide INVABRITE TUBULAR",
    warranty: "42 Month Warranty (18M FOC + 24M Pro-rata)",
    capacity: "Tubular Inverter Battery",
    summary:
      "Durable tubular inverter battery designed to handle frequent power interruptions with 42-month warranty.",
    specs: [
      ["Model", "Exide INVABRITE TUBULAR"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "42 Months (18M FOC + 24M Pro-rata)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
  {
    slug: "exide-invazest",
    name: "Exide INVAZEST",
    warranty: "72 Month Warranty (36M FOC + 36M Pro-rata)",
    capacity: "Tubular Inverter Battery",
    summary:
      "High-endurance tubular inverter battery with 72-month warranty engineered for maximum cyclic longevity.",
    specs: [
      ["Model", "Exide INVAZEST"],
      ["Segment", "Tubular Inverter Battery"],
      ["Warranty", "72 Months (36M FOC + 36M Pro-rata)"],
      ["Plate Technology", "Exide Torr Tubular (100-bar HADI Casting)"],
      ["Installation & Support", "Supply, installation & battery health check by Powerforce"],
    ],
  },
];

export { commonInverterFeatures };

export const Route = createFileRoute("/products/inverter/")({
  head: () => ({
    meta: [
      { title: "Inverter Batteries | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Exide InvaTubular, InvaMaster, InvaPlus, and InvaRed tall tubular inverter batteries for long backup and heavy power cuts.",
      },
    ],
  }),
  component: InverterPage,
});

function InverterPage() {
  return (
    <Page
      title="Inverter Battery"
      sub="Exide Torr Tubular inverter batteries engineered with 100-bar HADI casting for frequent outages and long backup life."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {inverterProducts.map((item) => {
          const img = inverterImages[item.slug] ?? "/logo/exide 1.png";
          return (
            <Link
              key={item.slug}
              to="/products/inverter/$slug"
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
                    {(item.warranty.split("(")[0] ?? item.warranty).trim()}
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
