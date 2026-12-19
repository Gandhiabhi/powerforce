import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const servoStabilizerImages: Record<string, string> = {
  "servo-control-oil-cooled-voltage-stabilizer":
    "/servo-stabilizer/servo-control-oil-cooled-voltage-stabilizer.png",
  "servo-control-air-cooled-voltage-stabilizer":
    "/servo-stabilizer/servo-control-air-cooled-voltage-stabilizer.png",
};

export interface ServoStabilizerProduct {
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

export const servoStabilizerProducts: ServoStabilizerProduct[] = [
  {
    slug: "servo-control-oil-cooled-voltage-stabilizer",
    name: "Servo Control Oil Cooled Voltage Stabilizer",
    capacity: "3-Phase Natural Oil-Cooled",
    phase: "415 V AC ±1% Output",
    summary:
      "Heavy-duty three-phase natural oil-cooled servo voltage stabilizer built to deliver tightly regulated 415 V AC (±1%) output from wide 360–480 V mains fluctuations.",
    about:
      "Designed for demanding industrial operations where incoming utility supply swings unpredictably, the Servo Control Oil Cooled Voltage Stabilizer maintains steady three-phase AC power within ±1% tolerance. It combines individual-phase low-maintenance dimmers and buck-boost transformers driven by AC synchronous motors with natural oil cooling and a plug-in microprocessor LCD control card for rapid field servicing. Housed in a spacious powder-coated tubular MS enclosure on heavy-duty wheels, it provides comprehensive VIF digital metering, phase-wise trip indications, and timestamped error logging.",
    whoShouldChoose:
      "Recommended for dairy processing plants, chemical and continuous process industries, gear manufacturing units, CNC/VMC shops, and research establishments running heavy or unbalanced three-phase machinery under continuous duty.",
    features: [
      "Plug-in microprocessor LCD control card for high regulation accuracy and effortless servicing",
      "Digital VIF display showing voltage, current, and frequency on all input and output phases",
      "Mains incoming neon indicators plus individual-phase under/over-voltage trip alerts",
      "Built-in timestamped fault and error logging with date and time history",
      "Spacious powder-coated pipe-frame MS enclosure mounted on wheels for mobility and service access",
      "Over-voltage, under-voltage, single-phasing, phase-reversal, and input MCCB short-circuit protection",
    ],
    highlights: [
      "Natural oil cooling with >98.5% efficiency & zero waveform distortion",
      "360–480 V AC (L-L) input range regulated to 415 V AC ±1%",
      "Independent per-phase auto/manual operation & INC/DEC toggle switches",
      "IS 9815:1994 compliant engineering, site installation & AMC support by Powerforce",
    ],
    specs: [
      ["Product Line", "Servo Control Oil Cooled Voltage Stabilizer"],
      ["Load Configuration", "Unbalanced Three-Phase Type"],
      ["Cooling Method", "Natural Oil-Cooled"],
      ["Dimmers / Variacs", "Individual-phase low/zero-maintenance dimmers"],
      ["Buck-Boost Transformer", "Dedicated buck-boost transformers for each phase"],
      ["Servo Drive Motors", "AC synchronous motors per phase"],
      ["Correction Speed", "> 20 V / sec"],
      ["Response Time", "< 10 milliseconds"],
      ["Standard Compliance", "Built as per IS 9815:1994"],
      ["Input Voltage Range", "360 – 480 V AC (L-L)"],
      ["Operating Frequency", "47 – 53 Hz"],
      ["Input Power Factor Effect", "Nil (zero adverse impact on power factor)"],
      ["Input Mains Switchgear", "Suitably rated MCB / MCCB on input side"],
      ["Output Voltage", "415 V AC ±1% (L-L)"],
      ["Efficiency", "Greater than 98.5%"],
      ["Output Waveform Distortion", "Nil"],
      ["MS Enclosure", "Powder-coated tubular-frame enclosure with wheels for smooth movement"],
      [
        "Control & Display Features",
        "Plug-in microprocessor LCD card, VIF display, mains neon lamps & timestamped error log",
      ],
      [
        "Auto / Manual Features",
        "Per-phase auto/manual selector and INC/DEC manual voltage toggle switches",
      ],
      [
        "Monitoring & Metering",
        "Digital voltage, current, and frequency metering across all phases with UV/OV trip indicators",
      ],
      [
        "Protection Features",
        "Over-voltage, under-voltage, input MCCB short-circuit, single-phasing & phase-reversal prevention",
      ],
      ["Ambient Operating Temperature", "Up to 50°C ambient"],
      [
        "Cable Glands & Wiring",
        "Dedicated input/output cable glands, multi-strand copper wiring & earthing bolt",
      ],
      [
        "Installation & Support",
        "kVA sizing, site survey, commissioning & preventive AMC support by Powerforce",
      ],
    ],
  },
  {
    slug: "servo-control-air-cooled-voltage-stabilizer",
    name: "Servo Control Air Cooled Voltage Stabilizer",
    capacity: "3-Phase Natural Air-Cooled",
    phase: "415 V AC ±1% Output",
    summary:
      "High-efficiency (>98.5%) three-phase natural air-cooled servo voltage stabilizer engineered to cut electrical equipment breakdowns, save 5–25% energy, and stabilize unbalanced or balanced loads.",
    about:
      "Engineered for clean indoor industrial and commercial power rooms, the Servo Control Air Cooled Voltage Stabilizer holds a precise 415 V AC (±1%) three-phase output across a 360–480 V AC input window without adding oil-containment overhead. By stabilizing supply voltage with >98.5% efficiency and fast <10 ms response, it helps reduce electrical equipment breakdowns by up to 70%, lower energy consumption by 5–25%, and trim Maximum Demand Indicator (MDI) readings while improving effective power factor by 10–15%.",
    whoShouldChoose:
      "Ideal for dairy units, chemical & process plants, gear manufacturing, laboratories, printing presses, medical imaging rooms, and commercial facilities requiring balanced or unbalanced three-phase stabilization with air cooling.",
    features: [
      "Up to 70% reduction in electrical equipment breakdowns under fluctuating utility mains",
      "5–25% typical energy savings depending on site voltage variation and plant running hours",
      "10–15% reduction in Maximum Demand Indicator (MDI) with 10–15% power factor improvement",
      "Configurable for unbalanced or balanced three-phase loads per site requirements",
      "Plug-in microprocessor LCD control card with individual-phase auto/manual & INC/DEC switches",
      "Over-voltage, under-voltage, single-phasing, phase-reversal & MCCB short-circuit protection",
    ],
    highlights: [
      "Natural air cooling with >98.5% efficiency & zero waveform distortion",
      "360–480 V AC (L-L) input stabilized to 415 V AC ±1%",
      "Supports both unbalanced & balanced three-phase plant loads",
      "1-year warranty backed by Powerforce commissioning & pan-India support",
    ],
    specs: [
      ["Product Line", "Servo Control Air Cooled Voltage Stabilizer"],
      ["Load Configuration", "Unbalanced Type (Balanced option available on request)"],
      ["Cooling Method", "Natural Air-Cooled"],
      ["Dimmers / Variacs", "Individual-phase low/zero-maintenance dimmers"],
      ["Buck-Boost Transformer", "Dedicated buck-boost transformers for each phase"],
      ["Servo Drive Motors", "AC synchronous motors per phase"],
      ["Correction Speed", "> 20 V / sec"],
      ["Response Time", "< 10 milliseconds"],
      ["Standard Compliance", "Built as per IS 9815:1994"],
      ["Input Voltage Range", "360 – 480 V AC (L-L)"],
      ["Operating Frequency", "47 – 53 Hz"],
      ["Input Power Factor Effect", "Nil (stabilized voltage aids 10–15% site PF improvement)"],
      ["Input Mains Switchgear", "Suitably rated MCB / MCCB on input side"],
      ["Output Voltage", "415 V AC ±1% (L-L)"],
      ["Efficiency", "Greater than 98.5%"],
      ["Output Waveform Distortion", "Nil"],
      [
        "Control & Display Features",
        "Plug-in microprocessor LCD control card with digital voltage, current & frequency metering",
      ],
      [
        "Auto / Manual Features",
        "Per-phase auto/manual selector and INC/DEC manual voltage toggle switches",
      ],
      [
        "Protection Features",
        "Over-voltage, under-voltage, input MCCB short-circuit, single-phasing & phase-reversal prevention",
      ],
      ["Ambient Operating Temperature", "Up to 50°C ambient"],
      [
        "Cable Glands & Wiring",
        "Dedicated input/output cable glands, multi-strand copper wiring & earthing bolt",
      ],
      [
        "Warranty & Support",
        "1-year unconditional warranty from site installation, backed by Powerforce AMC & service",
      ],
    ],
  },
];

export const Route = createFileRoute("/products/servo-stabilizer/")({
  head: () => ({
    meta: [{ title: "Servo Stabilizers | Powerforce Energy Solution" }],
  }),
  component: ServoStabilizerPage,
});

function ServoStabilizerPage() {
  return (
    <Page
      title="Servo Stabilizers"
      sub="Oil-cooled and air-cooled three-phase servo controlled voltage stabilizers delivering ±1% regulated power."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {servoStabilizerProducts.map((item) => {
          const img = servoStabilizerImages[item.slug] ?? "/products/servo-stabilizers.jpg";
          return (
            <Link
              key={item.slug}
              to="/products/servo-stabilizer/$slug"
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
