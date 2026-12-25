import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const ultraIsolationImages: Record<string, string> = {
  "ultra-isolation-transformer": "/products/isolation-transformer-pdf.jpg",
};

export interface UltraIsolationProduct {
  slug: string;
  name: string;
  capacity: string;
  phase: string;
  summary: string;
  about: string;
  whoShouldChoose: string;
  features: string[];
  highlights: string[];
  specs: Array<[string, string]>;
}

export const ultraIsolationProducts: UltraIsolationProduct[] = [
  {
    slug: "ultra-isolation-transformer",
    name: "Ultra Isolation Transformer",
    capacity: "230 / 415 V (1/3+N)",
    phase: "1-Phase & 3-Phase",
    summary:
      "Ultra isolation transformer (230/415 V ±10%, 1/3+N) with >100 MΩ DC galvanic isolation, 2500 V AC breakdown strength, >110 dB common-mode noise rejection, and 0.005–0.009 pF coupling.",
    about:
      "Engineered for high-noise industrial, medical, CNC, and IT environments, the Powerforce Ultra Isolation Transformer provides 1:1 (or custom) galvanic isolation between primary and secondary windings, attenuating common-mode noise (>110 dB) with 0.005 to 0.009 pF coupling capacitance.",
    whoShouldChoose:
      "Ideal for CNC/VMC machining centers, medical imaging suites, data centers, UPS feeders, and precision laboratory equipment.",
    features: [
      "Input & Output Voltage: 230/415 V (Acceptable ± 10%) 1/3+N",
      "Transformer Ratio: 1:1 (or as per customer's requirement)",
      "DC Galvanic Isolation: Over 100 MΩ between windings or to ground at 500 V DC",
      "Breakdown strength: 2500 V AC for 2 Minutes",
      "Common-mode noise rejection better than 110 dB (0.005 to 0.009 pF)",
      "Air / Oil cooled with load regulation within and up to 4%",
    ],
    highlights: [
      "230/415 V (1/3+N) · 47 to 63 Hz line frequency",
      "> 110 dB common-mode noise rejection",
      "2500 V AC breakdown strength for 2 Minutes",
      "Air / Oil cooled options supplied & supported by Powerforce",
    ],
    specs: [
      ["Product Line", "Ultra Isolation Transformer"],
      ["Input Voltage", "230/415 V (Acceptable ± 10%) 1/3+N"],
      ["Output Voltage", "230/415 V (same as Input) 1/3+N"],
      ["Transformer Ratio", "1:1 (or as per customer's requirement)"],
      [
        "DC Galvanic Isolation",
        "Over 100 MΩ between windings or any winding to ground at 500 V DC",
      ],
      ["Breakdown Strength", "2500 V AC for 2 Minutes"],
      ["Common Mode Noise Rejection", "Better than 110 dB"],
      ["Coupling Capacitance", "0.005 to 0.009 pF"],
      ["Line Frequency", "47 to 63 Hz"],
      ["Load Regulation", "Within and up to 4%"],
      ["Cooling", "Air / Oil cooled"],
    ],
  },
];

export const Route = createFileRoute("/products/ultra-isolation-transformers/")({
  head: () => ({
    meta: [
      { title: "Ultra Isolation Transformers | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Electrostatic-shielded ultra isolation transformers for galvanic isolation, spike attenuation, and clean power on sensitive loads.",
      },
    ],
  }),
  component: UltraIsolationPage,
});

function UltraIsolationPage() {
  return (
    <Page
      title="Ultra Isolation Transformers"
      sub="Multi-shielded galvanic isolation transformers built to suppress common-mode noise, transients, and ground loops for CNC, medical, and IT loads."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ultraIsolationProducts.map((item) => {
          const img = ultraIsolationImages[item.slug] ?? "/products/isolation-transformers.jpg";
          return (
            <Link
              key={item.slug}
              to="/products/ultra-isolation-transformers/$slug"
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
