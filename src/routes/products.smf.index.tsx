import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ProductVariantCard } from "../components/product-detail";
import { Page, card } from "../components/site";

export const smfImages: Record<string, string> = {
  "exide-powersafe-ehp-ft": "/smf/exide-powersafe-ehp-ft.jpg",
  "exide-powersafe-ehp": "/smf/exide-powersafe-ehp.jpg",
  "exide-powersafe-plus": "/smf/exide-powersafe-plus.jpg",
  "exide-nxt-plus": "/smf/exide-nxt-plus.jpg",
};

export interface SmfProduct {
  slug: string;
  name: string;
  capacity: string;
  phase: string;
  summary: string;
  about: string;
  features: string[];
  variants?: ProductVariantCard[];
  specs: Array<[string, string]>;
}

export const smfProducts: SmfProduct[] = [
  {
    slug: "exide-powersafe-ehp-ft",
    name: "Exide Powersafe EHP Front Access (FT)",
    capacity: "340W – 750W (15 min @ 1.67 VPC)",
    phase: "12V AGM VRLA · 10 Yr Design Life",
    summary:
      "Premium front-access range of data center batteries (EHP12-340W-FT to EHP12-750W-FT) with 10-year float life at 25°C, FRV0 flame-retardant ABS container, and M6 bolt-on front terminals.",
    about:
      "Exide Powersafe EHP Front Access (FT) batteries combine superior high-rate power capability with true front-access design for effortless maintenance and optimal rack or cabinet space utilization in enterprise data centers.",
    features: [
      "Maintenance-free AGM VRLA with synthetic fiber reinforced absorbent glass mat",
      "True front access sleek design with M6 bolt-on brass insert terminals",
      "Flame-retardant grade ABS (FRV0) heat-sealed container & cover",
      "Corrosion-resistant Lead-Calcium-Tin positive grid alloy & low gassing",
      "Flame-arresting, self-resealing vent valves & 10-year float design life at 25°C",
    ],
    variants: [
      {
        name: "EHP12-340W-FT",
        capacity: "340W (15 min) · 34.5 kg",
        image: "/smf/exide-powersafe-ehp-ft.jpg",
        summary: "513 × 110 × 241 mm · 4.50 mΩ IR · 2100A short-circuit current.",
      },
      {
        name: "EHP12-450W-FT",
        capacity: "450W (15 min) · 51.3 kg",
        image: "/smf/exide-powersafe-ehp-ft.jpg",
        summary: "568 × 126 × 299 mm · 4.10 mΩ IR · 3200A short-circuit current.",
      },
      {
        name: "EHP12-560W-FT",
        capacity: "560W (15 min) · 54.7 kg",
        image: "/smf/exide-powersafe-ehp-ft.jpg",
        summary: "568 × 126 × 299 mm · 3.60 mΩ IR · 3300A short-circuit current.",
      },
      {
        name: "EHP12-640W-FT",
        capacity: "640W (15 min) · 61.3 kg",
        image: "/smf/exide-powersafe-ehp-ft.jpg",
        summary: "568 × 126 × 320 mm · 3.30 mΩ IR · 3700A short-circuit current.",
      },
      {
        name: "EHP12-750W-FT",
        capacity: "750W (15 min) · 68.5 kg",
        image: "/smf/exide-powersafe-ehp-ft.jpg",
        summary: "622 × 126 × 326 mm · 3.10 mΩ IR · 4100A short-circuit current.",
      },
    ],
    specs: [
      ["Models", "EHP12-340W-FT / 450W-FT / 560W-FT / 640W-FT / 750W-FT"],
      ["15-Min Power Rating (1.67 VPC)", "340 W to 750 W"],
      ["Design Life", "10 Years in float application at 25°C"],
      ["Charging (20–30°C)", "Float: 13.62 V ± 0.1 V · Boost: 14.10 V ± 0.1 V (-18 mV/°C/12V)"],
      ["Terminal & Torque", "M6 Bolt-on Terminal (11.3 N-m)"],
      ["Container Material", "Flame Retardant Grade ABS (FRV0)"],
    ],
  },
  {
    slug: "exide-powersafe-ehp",
    name: "Exide Powersafe EHP Data Center",
    capacity: "390W – 730W (15 min @ 1.67 VPC)",
    phase: "12V AGM VRLA · High Power",
    summary:
      "Premium high-rate data center SMF batteries (EHP12-390W to EHP12-730W) delivering 65–67 W/kg specific power, ultra-low internal resistance, and reinforced ribbed containers.",
    about:
      "Exide Powersafe EHP batteries are built for mission-critical UPS and data center applications requiring high energy density, rapid recharge, and reliable high-rate discharge down to 10.02V.",
    features: [
      "High energy density & specific power (65–67 W/kg) vs regular SMF batteries",
      "Double-sealed robust M8 bolt terminals & reinforced ribbed container",
      "Lower internal resistance (3.15–4.90 mΩ) for fast recharge",
      "Lead-Calcium-Tin (Ca-Sn) alloy for minimal gassing & low self-discharge",
      "Self-regulating pressure relief valve & microporous glass fiber separator",
    ],
    variants: [
      {
        name: "EHP12-390W",
        capacity: "390W (15 min) · 67 W/kg",
        image: "/smf/exide-powersafe-ehp.jpg",
        summary: "407 × 173 × 235 mm · 4.90 mΩ IR · 2100A short-circuit current.",
      },
      {
        name: "EHP12-440W",
        capacity: "440W (15 min) · 66 W/kg",
        image: "/smf/exide-powersafe-ehp.jpg",
        summary: "452 × 172 × 239 mm · 4.35 mΩ IR · 2500A short-circuit current.",
      },
      {
        name: "EHP12-540W",
        capacity: "540W (15 min) · 67 W/kg",
        image: "/smf/exide-powersafe-ehp.jpg",
        summary: "536 × 186 × 250 mm · 3.70 mΩ IR · 3100A short-circuit current.",
      },
      {
        name: "EHP12-730W",
        capacity: "730W (15 min) · 65 W/kg",
        image: "/smf/exide-powersafe-ehp.jpg",
        summary: "533 × 250 × 250 mm · 3.15 mΩ IR · 4100A short-circuit current.",
      },
    ],
    specs: [
      ["Models", "EHP12-390W / EHP12-440W / EHP12-540W / EHP12-730W"],
      ["15-Min Power Rating (1.67 VPC)", "390 W to 730 W"],
      ["Specific Power", "65 – 67 W/Kg"],
      ["Charging (20–30°C)", "Float: 13.7 V ± 0.1 V · Boost: 14.1 V ± 0.1 V (-18 mV/°C/12V)"],
      ["Terminal & Torque", "M8 Bolt & Nut (12.3 N-m)"],
    ],
  },
  {
    slug: "exide-powersafe-plus",
    name: "Exide Powersafe Plus",
    capacity: "7 Ah – 200 Ah @ C20",
    phase: "12V SMF VRLA · 24 Month Warranty",
    summary:
      "Sealed maintenance-free VRLA batteries (EP 26-12 to EP 200-12, plus 7Ah–18Ah, 84Ah, 130Ah, 160Ah) conforming to JISC8702 with 24-month warranty and 10-year design life.",
    about:
      "Exide Powersafe Plus is an ISO 9001, ISO 14001, and ISO 45001 certified SMF VRLA range engineered for UPS and power applications with fast recovery from deep discharge, >90% Ah efficiency, and <3% monthly self-discharge.",
    features: [
      "24-Month manufacturer warranty & 10-year design life (26Ah & above)",
      "Performance characteristics conforming to JISC8702",
      "Free from orientation constraints, eco-friendly & ready to use",
      "Ah efficiency > 90% and Wh efficiency > 80%",
      "Low self-discharge (< 3% per month at 27°C) & fast deep-discharge recovery",
    ],
    variants: [
      {
        name: "EP 26-12 & EP 42-12",
        capacity: "26 Ah / 42 Ah @ C20",
        image: "/smf/exide-powersafe-plus.jpg",
        summary: "M5 Flag terminals · ABS / PPCP containers · 671–1001 W (10 min).",
      },
      {
        name: "EP 65-12 & EP 75-12",
        capacity: "65 Ah / 75 Ah @ C20",
        image: "/smf/exide-powersafe-plus.jpg",
        summary: "M6 Flag terminals · PPCP container · 1625–1828 W (10 min).",
      },
      {
        name: "EP 100-12 to EP 200-12",
        capacity: "100 / 120 / 150 / 200 Ah",
        image: "/smf/exide-powersafe-plus.jpg",
        summary: "M8 Flag / Bolt-on terminals · PPCP-FR flame-retardant container.",
      },
    ],
    specs: [
      ["Models", "EP 26-12 to EP 200-12 (also 7Ah–18Ah, 84Ah, 130Ah, 160Ah)"],
      ["Warranty & Design Life", "24 Months Warranty · 10 Years Design Life (26Ah+)"],
      ["Operating Temp & Self-Discharge", "0°C – 45°C · < 3% per month at 27°C"],
      ["Efficiency", "Ah Efficiency > 90% · Wh Efficiency > 80%"],
      ["Charging (20–30°C)", "Float: 13.7 ± 0.1 V · Boost: 14.1 ± 0.1 V"],
    ],
  },
  {
    slug: "exide-nxt-plus",
    name: "Exide NXT+ Series",
    capacity: "26 Ah – 200 Ah @ C20",
    phase: "12V Fire-Retardant VRLA · 36 Month Warranty",
    summary:
      "Category-first 36-month warranty fire-retardant SMF VRLA UPS batteries (NXT+26 to NXT+200) with proprietary Pb-Ca-Sn alloy, 10-year design float life, and 20% extended service life.",
    about:
      "Built for zero-disruption UPS backup when a split second matters, Exide NXT+ features a unique crystal network, special anti-corrosion additives, and fire-retardant ABS-FR / PPCP-FR plastic containers.",
    features: [
      "Category-first 36-Month warranty & 20% extended service life",
      "Fire-retardant ABS-FR / PPCP-FR plastic container and cover",
      "Proprietary Pb-Ca-Sn alloy & unique crystal network active material",
      "10-year design float life & 1200–1300 cycles at 30% DoD (25°C)",
      "Non-spillable AGM VRLA with < 3% monthly self-discharge",
    ],
    variants: [
      {
        name: "NXT+26 & NXT+42",
        capacity: "26 Ah / 42 Ah (9 / 14 kg)",
        image: "/smf/exide-nxt-plus.jpg",
        summary: "M5-Flag terminals · 390–420 A max discharge · 2.5 N-m torque.",
      },
      {
        name: "NXT+65 & NXT+75",
        capacity: "65 Ah / 75 Ah (20 / 23 kg)",
        image: "/smf/exide-nxt-plus.jpg",
        summary: "M6-Flag terminals · PPCP-FR container · 500 A max discharge.",
      },
      {
        name: "NXT+100 to NXT+200",
        capacity: "100 / 120 / 150 / 200 Ah",
        image: "/smf/exide-nxt-plus.jpg",
        summary: "M8-Flag / M8-Bolt terminals · PPCP-FR · 600–1200 A max discharge.",
      },
    ],
    specs: [
      ["Models", "NXT+26 / 42 / 65 / 75 / 100 / 120 / 150 / 200"],
      ["Warranty & Design Life", "36 Months Warranty · 10 Years Design Float Life"],
      ["Cycle Life & Self-Discharge", "1200–1300 cycles @ 30% DoD · < 3% per month at 25°C"],
      ["Plastic Material", "Fire Retardant ABS-FR (26–42Ah) / PPCP-FR (65–200Ah)"],
      ["Charging (20–30°C)", "Float: 13.7 ± 0.1 V · Boost: 14.1 ± 0.1 V (-18 mV/°C/12V)"],
    ],
  },
];

export const Route = createFileRoute("/products/smf/")({
  head: () => ({
    meta: [{ title: "SMF Batteries | Powerforce Energy Solution" }],
  }),
  component: SmfPage,
});

function SmfPage() {
  return (
    <Page
      title="Exide SMF Batteries"
      sub="Sealed Maintenance-Free (SMF) VRLA batteries engineered for UPS systems, data centers, and mission-critical backup."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {smfProducts.map((item) => {
          const img = smfImages[item.slug] ?? "/products/smf-batteries.jpg";
          return (
            <Link
              key={item.slug}
              to="/products/smf/$slug"
              params={{ slug: item.slug }}
              className={`${card} group flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md`}
            >
              <div>
                <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                  <img
                    src={img}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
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
