import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const normalIsolationImages: Record<string, string> = {
  "three-phase-normal-isolation-transformer": "/products/normal-isolation-transformers.jpg",
  "single-phase-normal-isolation-transformer": "/products/normal-isolation-transformers.jpg",
};

export interface NormalIsolationProduct {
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

export const normalIsolationProducts: NormalIsolationProduct[] = [
  {
    slug: "three-phase-normal-isolation-transformer",
    name: "Three Phase Isolation Transformer",
    capacity: "5 kVA – 500 kVA",
    phase: "3-Phase Galvanic Isolation",
    summary:
      "Heavy-duty three-phase normal isolation transformer (5–500 kVA) offering reliable galvanic isolation, harmonic & DC-component blocking, and clean neutral generation for plant feeders.",
    about:
      "Built for rugged industrial distribution, UPS bypass/input isolation, and step-up/step-down voltage matching, the Three Phase Isolation Transformer separates primary utility feeders from downstream machinery using dedicated primary and secondary windings on a low-loss CRGO core. It blocks DC components, suppresses ground-fault circulating currents, establishes a fresh solidly grounded neutral (Dyn11), and improves safety across factory floors and commercial buildings.",
    whoShouldChoose:
      "Ideal for industrial plants, HVAC chillers, VFD/motor drives, welding & fabrication lines, UPS input/output feeders, and commercial LT panels needing cost-effective three-phase galvanic isolation or voltage conversion.",
    features: [
      "Complete electrical isolation between mains input and load distribution feeder",
      "Standard Delta-Star (Dyn11) vector group creates a clean bonded secondary neutral",
      "Electrostatic screen between primary and secondary helps reduce switching noise",
      "Vacuum-impregnated Class F / Class H windings on CRGO low-loss laminations",
      "High short-time overload endurance and > 97.5% full-load operating efficiency",
      "Available in custom input/output ratios (e.g., 415 V / 415 V, 440 V / 400 V, 415 V / 208 V)",
    ],
    highlights: [
      "5 kVA – 500 kVA three-phase capacities for industrial & commercial loads",
      "Eliminates ground loops and isolates downstream equipment from earth faults",
      "Ventilated indoor steel enclosure with copper/brass busbar terminations",
      "Sizing, supply, installation & AMC support by Powerforce",
    ],
    specs: [
      ["Product Line", "Three Phase Isolation Transformer"],
      ["Rated Capacity", "5 kVA to 500 kVA"],
      ["Phase & Vector Group", "3-Phase, Delta / Star (Dyn11) or Star / Star"],
      ["Primary / Secondary Voltage", "415 V AC (custom 200 / 380 / 400 / 440 V taps available)"],
      ["Operating Frequency", "50 Hz / 60 Hz"],
      ["Efficiency", "> 97.5% at full load"],
      ["Insulation Resistance", "> 500 MΩ at 500 V DC"],
      ["Dielectric Strength", "2000 V – 2500 V AC for 60 seconds"],
      ["Shielding", "Single electrostatic Faraday screen (standard)"],
      ["Core Material", "Low-loss CRGO silicon steel laminations"],
      ["Insulation Class", "Class F / Class H varnish-impregnated"],
      ["Regulation", "< 3% no-load to full-load"],
      ["Cooling & Enclosure", "Natural Air-Cooled (AN) industrial powder-coated cabinet"],
      ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
    ],
  },
  {
    slug: "single-phase-normal-isolation-transformer",
    name: "Single Phase Isolation Transformer",
    capacity: "1 kVA – 30 kVA",
    phase: "1-Phase Galvanic Isolation",
    summary:
      "Dependable single-phase double-wound isolation transformer (1–30 kVA) providing safe mains separation, earth-leakage isolation, and step-up/step-down matching for panels and benches.",
    about:
      "The Single Phase Isolation Transformer uses physically separated primary and secondary windings to decouple sensitive control panels, imported machinery, and test benches from the live mains earth reference. It prevents shock hazards from accidental line-to-earth contact, blocks neutral-to-earth voltage drift, and cleanly matches regional single-phase voltages such as 230 V to 110 V or 230 V to 230 V.",
    whoShouldChoose:
      "Well suited for imported 110 V / 230 V machinery, PLC control cabinets, test & repair workbenches, medical waiting/clinic equipment, lighting panels, and single-phase commercial feeders.",
    features: [
      "Double-wound construction isolates load circuits from direct mains earth reference",
      "Enhances operator safety during maintenance, diagnostics, and bench testing",
      "Blocks DC offset and minimizes neutral-to-earth voltage interference",
      "High-grade Class F/H enameled winding with low magnetizing current",
      "Available in 1:1 (230 V / 230 V) or step-down (230 V / 110 V) configurations",
      "Compact powder-coated enclosure for wall or floor mounting",
    ],
    highlights: [
      "1 kVA – 30 kVA single-phase galvanic isolation & voltage matching",
      "High efficiency (> 97%) with quiet low-hum CRGO lamination stack",
      "Protects control panels, imported tools & single-phase feeders",
      "Supplied & supported across Gujarat by Powerforce",
    ],
    specs: [
      ["Product Line", "Single Phase Isolation Transformer"],
      ["Rated Capacity", "1 kVA to 30 kVA"],
      ["Phase Configuration", "Single Phase (Double-Wound)"],
      ["Input / Output Voltage", "230 V AC input; 230 V or 110 V AC isolated output"],
      ["Operating Frequency", "50 Hz / 60 Hz"],
      ["Efficiency", "> 97%"],
      ["Insulation Resistance", "> 500 MΩ at 500 V DC"],
      ["Dielectric Strength", "2000 V – 2500 V AC for 60 seconds"],
      ["Core & Winding", "CRGO laminations with Class F / Class H insulation"],
      ["Cooling & Enclosure", "Natural Air-Cooled (AN) steel enclosure"],
      ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
    ],
  },
];

export const Route = createFileRoute("/products/normal-isolation-transformers/")({
  head: () => ({
    meta: [{ title: "Normal Isolation Transformers | Powerforce Energy Solution" }],
  }),
  component: NormalIsolationPage,
});

function NormalIsolationPage() {
  return (
    <Page
      title="Normal Isolation Transformers"
      sub="Reliable galvanic isolation transformers engineered for electrical safety, voltage matching, and neutral-ground separation across industrial and commercial loads."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {normalIsolationProducts.map((item) => {
          const img =
            normalIsolationImages[item.slug] ?? "/products/normal-isolation-transformers.jpg";
          return (
            <Link
              key={item.slug}
              to="/products/normal-isolation-transformers/$slug"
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
