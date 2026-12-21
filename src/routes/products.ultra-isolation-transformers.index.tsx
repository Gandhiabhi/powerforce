import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const ultraIsolationImages: Record<string, string> = {
  "three-phase-ultra-isolation-transformer": "/products/isolation-transformers.jpg",
  "single-phase-ultra-isolation-transformer": "/products/isolation-transformers.jpg",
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
    slug: "three-phase-ultra-isolation-transformer",
    name: "Three Phase Ultra Isolation Transformer",
    capacity: "5 kVA – 500 kVA",
    phase: "3-Phase Ultra Isolation",
    summary:
      "Galvanically isolated three-phase ultra-isolation transformer (5–500 kVA) with multiple electrostatic shields, >100 dB common-mode noise attenuation, and <0.005 pF inter-winding coupling.",
    about:
      "Engineered for high-noise industrial and mission-critical IT environments, the Three Phase Ultra Isolation Transformer provides complete galvanic separation between primary and secondary windings alongside multi-layer electrostatic shielding. By holding inter-winding capacitance under 0.005 pF, it attenuates high-frequency spikes, RFI/EMI transients, switching surges, and ground-loop interference while establishing a clean, stable neutral-to-earth reference (< 1 V) downstream.",
    whoShouldChoose:
      "Ideal for CNC/VMC machining centers, medical imaging suites (CT/MRI), enterprise data centers, UPS input/output isolation, textile & pharma PLC panels, and precision testing laboratories.",
    features: [
      "Full primary-to-secondary galvanic isolation with triple electrostatic shielding",
      "> 100 dB common-mode noise attenuation and > 60 dB transverse-mode rejection",
      "Ultra-low inter-winding coupling capacitance (< 0.005 pF) for clean power",
      "Electrolytic grade copper windings with Class F / Class H insulation",
      "CRGO low-loss silicon steel core for high efficiency (> 97.5%) and low heat rise",
      "Establishes clean local neutral-ground reference with N-E voltage < 1 V",
    ],
    highlights: [
      "5 kVA – 500 kVA three-phase range (Delta-Star Dy11 / custom ratios)",
      "Attenuates high-frequency spikes, lightning transients, and ground loops",
      "Heavy-duty air-cooled powder-coated IP21/IP23 industrial cabinet",
      "Site load survey, sizing, commissioning & AMC support by Powerforce",
    ],
    specs: [
      ["Product Line", "Three Phase Ultra Isolation Transformer"],
      ["Rated Capacity", "5 kVA to 500 kVA"],
      ["Phase & Winding Vector", "3-Phase, Delta / Star (Dy11) or custom configuration"],
      ["Primary Voltage", "415 V AC (custom 380 / 400 / 440 V options)"],
      ["Secondary Voltage", "415 V AC (1:1 ratio or custom step-up/down)"],
      ["Operating Frequency", "50 Hz / 60 Hz"],
      ["Common Mode Noise Attenuation", "> 100 dB (up to 120 dB band-dependent)"],
      ["Transverse Mode Attenuation", "> 60 dB"],
      ["Coupling Capacitance", "< 0.005 pF"],
      ["Insulation Resistance", "> 1000 MΩ at 500 V DC"],
      ["Dielectric Strength", "2500 V AC for 60 seconds"],
      ["Efficiency", "> 97.5% at full resistive load"],
      ["Winding & Core Material", "100% Copper / CRGO M4 silicon steel core"],
      ["Insulation Class", "Class F / Class H varnish-impregnated"],
      ["Cooling & Enclosure", "Natural Air-Cooled (AN) indoor steel enclosure"],
      ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
    ],
  },
  {
    slug: "single-phase-ultra-isolation-transformer",
    name: "Single Phase Ultra Isolation Transformer",
    capacity: "1 kVA – 30 kVA",
    phase: "1-Phase Ultra Isolation",
    summary:
      "Compact single-phase ultra-isolation transformer (1–30 kVA) engineered to block common-mode spikes, ground-loop noise, and neutral-earth instability for sensitive electronics.",
    about:
      "Designed to protect sensitive single-phase instrumentation, laboratory equipment, and commercial IT infrastructure, the Single Phase Ultra Isolation Transformer physically isolates the load circuit from noisy utility mains using separate copper windings and multiple electrostatic Faraday shields. Its ultra-low inter-winding capacitance suppresses high-speed transients and establishes a clean neutral reference for microprocessor-based equipment.",
    whoShouldChoose:
      "Best suited for diagnostic pathology analyzers, telecom closets, broadcast & studio consoles, calibration benches, single-phase CNC controllers, and point-of-care medical equipment.",
    features: [
      "Complete galvanic separation eliminates ground loops and neutral-to-earth noise",
      "Multi-stage electrostatic Faraday shields attenuate spikes and RFI/EMI",
      "Common-mode noise rejection > 100 dB with < 0.005 pF coupling capacitance",
      "High-conductivity copper winding with low no-load loss CRGO laminations",
      "Zero output waveform distortion across linear and SMPS nonlinear loads",
      "Compact vent-cooled steel enclosure with heavy-duty input/output terminals",
    ],
    highlights: [
      "1 kVA – 30 kVA single-phase 230 V AC (1:1 isolated output)",
      "> 1000 MΩ insulation resistance & 2500 V AC dielectric withstand",
      "Protects sensitive SMPS supplies, microcontrollers & medical electronics",
      "Supplied, sized & supported across Gujarat by Powerforce",
    ],
    specs: [
      ["Product Line", "Single Phase Ultra Isolation Transformer"],
      ["Rated Capacity", "1 kVA to 30 kVA"],
      ["Phase Configuration", "Single Phase (1-Phase In / 1-Phase Isolated Out)"],
      ["Input / Output Voltage", "230 V AC (custom 110 / 220 / 240 V options)"],
      ["Operating Frequency", "50 Hz / 60 Hz"],
      ["Common Mode Noise Attenuation", "> 100 dB"],
      ["Coupling Capacitance", "< 0.005 pF"],
      ["Insulation Resistance", "> 1000 MΩ at 500 V DC"],
      ["Dielectric Strength", "2500 V AC for 60 seconds"],
      ["Efficiency", "> 97%"],
      ["Winding Material", "Copper double-wound with electrostatic shields"],
      ["Insulation Class", "Class F / Class H"],
      ["Cooling & Enclosure", "Natural Air-Cooled (AN) compact cabinet"],
      ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
    ],
  },
];

export const Route = createFileRoute("/products/ultra-isolation-transformers/")({
  head: () => ({
    meta: [{ title: "Ultra Isolation Transformers | Powerforce Energy Solution" }],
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
