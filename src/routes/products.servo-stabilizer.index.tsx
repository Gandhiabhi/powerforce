import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ProductVariantCard } from "../components/product-detail";
import { Page, card } from "../components/site";

export const servoStabilizerImages: Record<string, string> = {
  "servo-control-oil-cooled-voltage-stabilizer":
    "/servo-stabilizer/servo-control-oil-cooled-voltage-stabilizer.png",
  "servo-control-air-cooled-voltage-stabilizer":
    "/servo-stabilizer/servo-control-air-cooled-voltage-stabilizer.png",
  "oil-cooled-servo-voltage-stabilizers":
    "/servo-stabilizer/oil-cooled-servo-voltage-stabilizers.png",
  "three-phase-servo-voltage-stabilizer":
    "/servo-stabilizer/three-phase-servo-voltage-stabilizer.png",
  "single-phase-servo-voltage-stabilizer":
    "/servo-stabilizer/single-phase-servo-voltage-stabilizer.png",
  "servo-stabilizer-for-home": "/servo-stabilizer/servo-stabilizer-for-home.png",
  "industrial-servo-voltage-stabilizer":
    "/servo-stabilizer/industrial-servo-voltage-stabilizer.png",
  "digital-servo-voltage-stabilizer": "/servo-stabilizer/digital-servo-voltage-stabilizer.jpg",
  "comtech-servo-voltage-stabilizer-3-phase":
    "/servo-stabilizer/comtech-servo-voltage-stabilizer-3-phase.jpg",
  "comtech-servo-voltage-stabilizer-1-phase":
    "/servo-stabilizer/comtech-servo-voltage-stabilizer-1-phase.png",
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
  variants?: Array<ProductVariantCard & { specs?: Array<[string, string]> }>;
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
  {
    slug: "oil-cooled-servo-voltage-stabilizers",
    name: "Oil Cooled Servo Voltage Stabilizers",
    capacity: "130 kVA – 1500 kVA",
    phase: "3-Phase Oil-Cooled",
    summary:
      "Heavy-duty three-phase oil-cooled servo voltage stabilizers (130 kVA to 1500 kVA) with BS:335 transformer oil cooling, microprocessor digital display, and 415 V ±1% regulated output.",
    about:
      "Engineered for high-capacity industrial plants facing wide utility voltage swings (250–500 V, 300–500 V, 340–480 V, or 360–460 V), Oil Cooled Servo Voltage Stabilizers use BS:335 standard transformer oil for superior thermal dissipation and continuous 120% overload endurance. Equipped with MCCB input protection, bypass changeover switch, and microprocessor-based digital metering, they safeguard critical machinery against single-phasing, high/low voltage, overload, neutral failure, and surges.",
    whoShouldChoose:
      "Ideal for large factories, rolling mills, textile plants, plastic & packaging lines, cold storages, and heavy-duty industrial feeders requiring 130 kVA to 1500 kVA continuous regulation.",
    features: [
      "Available in 130–250 kVA, 300–650 kVA, and 700–1500 kVA three-phase ranges",
      "BS:335 standard transformer oil cooling for continuous heavy-load operation",
      "Digital microprocessor-based display with automatic voltage correction",
      "120% overload capacity with MCCB input and bypass changeover switch",
      "Single-phasing, high/low voltage, overload current, neutral failure & surge protection",
      "Custom input voltage windows: 360–460 V, 340–480 V, 300–500 V, or 250–500 V",
    ],
    highlights: [
      "130 kVA – 1500 kVA three-phase oil-cooled industrial capacities",
      "415 V AC ±1% regulated output with >98% efficiency",
      "BS:335 transformer oil, MCCB input & bypass changeover switch",
      "Site survey, kVA sizing, commissioning & AMC support by Powerforce",
    ],
    variants: [
      {
        slug: "130-250-kva-servo-stabilizer",
        name: "130 kVA to 250 kVA Servo Stabilizer",
        capacity: "130 – 250 kVA",
        image: "/servo-stabilizer/oil-cooled-servo-voltage-stabilizers.png",
        summary:
          "Three-phase automatic oil-cooled stabilizer with 415 V ±1% output, MCCB input & bypass switch.",
        specs: [
          ["Model Rating", "130 kVA to 250 kVA Oil-Cooled Servo Stabilizer"],
          ["Capacity Range", "130 kVA – 250 kVA"],
          ["Phase Configuration", "Three Phase (Automatic)"],
          ["Cooling Medium", "BS:335 Standard Transformer Oil"],
          ["Input Voltage Range", "360–460 V / 340–480 V / 300–500 V / 250–500 V"],
          ["Output Voltage", "415 V AC ±1%"],
          ["Overload Capacity", "120%"],
          ["Display & Control", "Digital & Microprocessor-based"],
          ["Switchgear", "Input MCCB & Output Bypass Changeover Switch"],
          [
            "Protections",
            "Single-phasing, High/Low Voltage, Overload Current, Neutral Failure & Spike/Surge Protection",
          ],
          ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
        ],
      },
      {
        slug: "300-650-kva-servo-stabilizer",
        name: "300 kVA to 650 kVA Servo Stabilizer",
        capacity: "300 – 650 kVA",
        image: "/servo-stabilizer/oil-cooled-servo-voltage-stabilizers.png",
        summary:
          "Heavy-duty BS:335 oil-cooled unit with 120% overload capacity and microprocessor display.",
        specs: [
          ["Model Rating", "300 kVA to 650 kVA Oil-Cooled Servo Stabilizer"],
          ["Capacity Range", "300 kVA – 650 kVA"],
          ["Phase Configuration", "Three Phase (Automatic)"],
          ["Cooling Medium", "BS:335 Standard Transformer Oil"],
          ["Input Voltage Range", "360–460 V / 340–480 V / 300–500 V / 250–500 V"],
          ["Output Voltage", "415 V AC ±1%"],
          ["Overload Capacity", "120%"],
          ["Display & Control", "Digital & Microprocessor-based"],
          ["Switchgear", "Input MCCB & Output Bypass Changeover Switch"],
          [
            "Protections",
            "Single-phasing, High/Low Voltage, Overload Current, Neutral Failure & Spike/Surge Protection",
          ],
          ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
        ],
      },
      {
        slug: "700-1500-kva-servo-stabilizer",
        name: "700 kVA to 1500 kVA Servo Stabilizer",
        capacity: "700 – 1500 kVA",
        image: "/servo-stabilizer/oil-cooled-servo-voltage-stabilizers.png",
        summary:
          "High-capacity industrial oil-cooled stabilizer for continuous-duty factory feeders.",
        specs: [
          ["Model Rating", "700 kVA to 1500 kVA Oil-Cooled Servo Stabilizer"],
          ["Capacity Range", "700 kVA – 1500 kVA"],
          ["Phase Configuration", "Three Phase (Automatic)"],
          ["Cooling Medium", "BS:335 Standard Transformer Oil"],
          ["Input Voltage Range", "360–460 V / 340–480 V / 300–500 V / 250–500 V"],
          ["Output Voltage", "415 V AC ±1%"],
          ["Overload Capacity", "120%"],
          ["Display & Control", "Digital & Microprocessor-based"],
          ["Switchgear", "Input MCCB & Output Bypass Changeover Switch"],
          [
            "Protections",
            "Single-phasing, High/Low Voltage, Overload Current, Neutral Failure & Spike/Surge Protection",
          ],
          ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
        ],
      },
    ],
    specs: [
      ["Product Line", "Oil Cooled Servo Voltage Stabilizers"],
      ["Capacity Range", "130–250 kVA / 300–650 kVA / 700–1500 kVA"],
      ["Phase Configuration", "Three Phase (Automatic)"],
      ["Cooling Medium", "BS:335 Standard Transformer Oil"],
      ["Input Voltage Range", "360–460 V / 340–480 V / 300–500 V / 250–500 V"],
      ["Output Voltage", "415 V AC ±1%"],
      ["Overload Capacity", "120%"],
      ["Display & Control", "Digital & Microprocessor-based"],
      ["Input / Output Switchgear", "Input MCCB & Output Bypass Changeover Switch"],
      [
        "Protections",
        "Single-phasing, High/Low Voltage, Overload Current, Neutral Failure & Spike/Surge Protection",
      ],
      ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
    ],
  },
  {
    slug: "three-phase-servo-voltage-stabilizer",
    name: "Three Phase Servo Voltage Stabilizer",
    capacity: "10 kVA – 500+ kVA",
    phase: "3-Phase Balanced / Unbalanced",
    summary:
      "Precision three-phase servo voltage stabilizer delivering ±1% regulated 415 V AC output for balanced and unbalanced industrial, commercial, and medical loads.",
    about:
      "Built to stabilize three-phase utility supply across factories, hospitals, and commercial buildings, the Three Phase Servo Voltage Stabilizer uses motorized variacs and buck-boost transformers to correct voltage sags and swells in real time. Available in both air-cooled and oil-cooled configurations, it prevents motor burnout, reduces electrical breakdowns, and maintains equipment efficiency.",
    whoShouldChoose:
      "Recommended for manufacturing plants, CNC/VMC workshops, commercial complexes, hospitals, diagnostic centers, and HVAC/chiller installations on three-phase supply.",
    features: [
      "Tight ±1% output voltage regulation at 415 V AC (L-L)",
      "Supports both balanced and unbalanced three-phase load profiles",
      "High efficiency (>98%) with zero output waveform distortion",
      "Microprocessor digital display for phase-wise voltage, current & fault status",
      "Comprehensive trip protection for over/under-voltage, overload & phase loss",
      "Available in indoor air-cooled and heavy-duty oil-cooled enclosures",
    ],
    highlights: [
      "10 kVA – 500+ kVA three-phase capacities",
      "±1% output accuracy with fast servo motor correction",
      "Protects motors, compressors, CNCs & sensitive plant electronics",
      "Supplied, installed & serviced across Gujarat by Powerforce",
    ],
    specs: [
      ["Product Line", "Three Phase Servo Voltage Stabilizer"],
      ["Capacity Range", "10 kVA – 500+ kVA"],
      ["Phase Configuration", "Three Phase (Balanced & Unbalanced options)"],
      ["Cooling Options", "Air-Cooled / Oil-Cooled"],
      ["Output Voltage", "415 V AC ±1% (L-L)"],
      ["Operating Frequency", "47 – 53 Hz"],
      ["Efficiency", "> 98%"],
      ["Waveform Distortion", "Nil"],
      ["Protections", "Over-voltage, Under-voltage, Overload, Single-phasing & Phase-reversal"],
      ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
    ],
  },
  {
    slug: "single-phase-servo-voltage-stabilizer",
    name: "Single Phase Servo Voltage Stabilizer",
    capacity: "3 kVA – 20 kVA",
    phase: "1-Phase Air-Cooled",
    summary:
      "Compact air-cooled single-phase servo voltage stabilizer available in 3, 5, 7.5, 10, 15, and 20 kVA capacities for homes, clinics, offices, and commercial equipment.",
    about:
      "Designed for single-phase feeders experiencing frequent voltage drops or spikes, the Single Phase Servo Voltage Stabilizer delivers a steady 230 V AC (±1%) output across 3 kVA to 20 kVA ratings. Its natural air-cooled design, digital LCD/LED readout, and fast servo correction keep air conditioners, medical analyzers, office IT, and laboratory instruments running safely.",
    whoShouldChoose:
      "Ideal for clinics, pathology labs, retail shops, offices, telecom rooms, and residential setups needing 3 kVA to 20 kVA single-phase voltage regulation.",
    features: [
      "Available in 3 kVA, 5 kVA, 7.5 kVA, 10 kVA, 15 kVA & 20 kVA ratings",
      "Natural air-cooled compact cabinet for indoor wall or floor placement",
      "230 V AC ±1% regulated output with zero waveform distortion",
      "Digital display for input/output voltage and load status",
      "Automatic high/low voltage cut-off, overload & short-circuit protection",
      "Quiet, low-maintenance operation with high efficiency (>98%)",
    ],
    highlights: [
      "3, 5, 7.5, 10, 15 & 20 kVA single-phase air-cooled models",
      "Regulated 230 V AC ±1% output for sensitive single-phase loads",
      "Compact indoor footprint with digital voltage monitoring",
      "Supplied & supported across Ahmedabad & Gujarat by Powerforce",
    ],
    variants: [
      {
        slug: "3-kva-single-phase-servo-stabilizer",
        name: "3 kVA Single Phase Servo Stabilizer",
        capacity: "3 kVA",
        image: "/servo-stabilizer/single-phase-servo-voltage-stabilizer.png",
        summary: "Air-cooled 230 V AC ±1% stabilizer for home-office, lab & clinic loads.",
        specs: [
          ["Model Rating", "3 kVA Single Phase Servo Stabilizer"],
          ["Capacity", "3 kVA"],
          ["Phase Configuration", "Single Phase"],
          ["Cooling Method", "Air-Cooled"],
          ["Output Voltage", "230 V AC ±1%"],
          ["Efficiency", "> 98%"],
          ["Display", "Digital Input / Output Voltage Display"],
          ["Protections", "High/Low Voltage cut-off, Overload & Short-circuit protection"],
          ["Installation & Support", "Site survey, kVA sizing & service support by Powerforce"],
        ],
      },
      {
        slug: "5-kva-single-phase-servo-stabilizer",
        name: "5 kVA Single Phase Servo Stabilizer",
        capacity: "5 kVA",
        image: "/servo-stabilizer/single-phase-servo-voltage-stabilizer.png",
        summary: "Compact air-cooled voltage regulation for ACs, imaging & office equipment.",
        specs: [
          ["Model Rating", "5 kVA Single Phase Servo Stabilizer"],
          ["Capacity", "5 kVA"],
          ["Phase Configuration", "Single Phase"],
          ["Cooling Method", "Air-Cooled"],
          ["Output Voltage", "230 V AC ±1%"],
          ["Efficiency", "> 98%"],
          ["Display", "Digital Input / Output Voltage Display"],
          ["Protections", "High/Low Voltage cut-off, Overload & Short-circuit protection"],
          ["Installation & Support", "Site survey, kVA sizing & service support by Powerforce"],
        ],
      },
      {
        slug: "7-5-kva-single-phase-servo-stabilizer",
        name: "7.5 kVA Single Phase Servo Stabilizer",
        capacity: "7.5 kVA",
        image: "/servo-stabilizer/single-phase-servo-voltage-stabilizer.png",
        summary: "High-efficiency single-phase stabilizer with digital voltage display.",
        specs: [
          ["Model Rating", "7.5 kVA Single Phase Servo Stabilizer"],
          ["Capacity", "7.5 kVA"],
          ["Phase Configuration", "Single Phase"],
          ["Cooling Method", "Air-Cooled"],
          ["Output Voltage", "230 V AC ±1%"],
          ["Efficiency", "> 98%"],
          ["Display", "Digital Input / Output Voltage Display"],
          ["Protections", "High/Low Voltage cut-off, Overload & Short-circuit protection"],
          ["Installation & Support", "Site survey, kVA sizing & service support by Powerforce"],
        ],
      },
      {
        slug: "10-kva-single-phase-servo-stabilizer",
        name: "10 kVA Single Phase Servo Stabilizer",
        capacity: "10 kVA",
        image: "/servo-stabilizer/single-phase-servo-voltage-stabilizer.png",
        summary: "Heavy-duty single-phase air-cooled unit for commercial & diagnostic setups.",
        specs: [
          ["Model Rating", "10 kVA Single Phase Servo Stabilizer"],
          ["Capacity", "10 kVA"],
          ["Phase Configuration", "Single Phase"],
          ["Cooling Method", "Air-Cooled"],
          ["Output Voltage", "230 V AC ±1%"],
          ["Efficiency", "> 98%"],
          ["Display", "Digital Input / Output Voltage Display"],
          ["Protections", "High/Low Voltage cut-off, Overload & Short-circuit protection"],
          ["Installation & Support", "Site survey, kVA sizing & service support by Powerforce"],
        ],
      },
      {
        slug: "15-kva-single-phase-servo-stabilizer",
        name: "15 kVA Single Phase Servo Stabilizer",
        capacity: "15 kVA",
        image: "/servo-stabilizer/single-phase-servo-voltage-stabilizer.png",
        summary: "High-capacity single-phase stabilization with over/under-voltage cut-off.",
        specs: [
          ["Model Rating", "15 kVA Single Phase Servo Stabilizer"],
          ["Capacity", "15 kVA"],
          ["Phase Configuration", "Single Phase"],
          ["Cooling Method", "Air-Cooled"],
          ["Output Voltage", "230 V AC ±1%"],
          ["Efficiency", "> 98%"],
          ["Display", "Digital Input / Output Voltage Display"],
          ["Protections", "High/Low Voltage cut-off, Overload & Short-circuit protection"],
          ["Installation & Support", "Site survey, kVA sizing & service support by Powerforce"],
        ],
      },
      {
        slug: "20-kva-single-phase-servo-stabilizer",
        name: "20 kVA Single Phase Servo Stabilizer",
        capacity: "20 kVA",
        image: "/servo-stabilizer/single-phase-servo-voltage-stabilizer.png",
        summary: "Maximum-rating single-phase air-cooled servo stabilizer for large feeders.",
        specs: [
          ["Model Rating", "20 kVA Single Phase Servo Stabilizer"],
          ["Capacity", "20 kVA"],
          ["Phase Configuration", "Single Phase"],
          ["Cooling Method", "Air-Cooled"],
          ["Output Voltage", "230 V AC ±1%"],
          ["Efficiency", "> 98%"],
          ["Display", "Digital Input / Output Voltage Display"],
          ["Protections", "High/Low Voltage cut-off, Overload & Short-circuit protection"],
          ["Installation & Support", "Site survey, kVA sizing & service support by Powerforce"],
        ],
      },
    ],
    specs: [
      ["Product Line", "Single Phase Servo Voltage Stabilizer"],
      ["Capacity Range", "3, 5, 7.5, 10, 15 & 20 kVA"],
      ["Phase Configuration", "Single Phase"],
      ["Cooling Method", "Air-Cooled"],
      ["Output Voltage", "230 V AC ±1%"],
      ["Efficiency", "> 98%"],
      ["Display", "Digital Input / Output Voltage Display"],
      ["Protections", "High/Low Voltage cut-off, Overload & Short-circuit protection"],
      ["Installation & Support", "Site survey, kVA sizing & service support by Powerforce"],
    ],
  },
  {
    slug: "servo-stabilizer-for-home",
    name: "Servo Stabilizer for Home",
    capacity: "3 kVA – 20 kVA",
    phase: "1-Phase / 3-Phase Home",
    summary:
      "Mainline servo voltage stabilizer for homes and villas engineered to protect air conditioners, refrigerators, TVs, water pumps, and home-office electronics from grid fluctuations.",
    about:
      "A mainline Servo Stabilizer for Home protects every appliance in your residence from damaging voltage surges, brownouts, and erratic grid supply. Unlike basic relay stabilizers that step voltage abruptly, a servo stabilizer smoothly regulates output to 230 V AC ±1%, extending the life of inverter ACs, refrigerators, washing machines, and smart home electronics.",
    whoShouldChoose:
      "Best suited for independent homes, bungalows, apartments, and home offices facing frequent low-voltage evenings or sudden high-voltage spikes.",
    features: [
      "Whole-home mainline protection for ACs, refrigerators, TVs & pumps",
      "Smooth servo-controlled 230 V AC ±1% output without relay clicks",
      "Digital display showing live incoming and outgoing voltage",
      "Built-in time-delay & high/low voltage cut-off for compressor safety",
      "Compact, powder-coated indoor enclosure with low acoustic noise",
      "High efficiency (>98%) with negligible no-load power loss",
    ],
    highlights: [
      "3 kVA – 20 kVA mainline residential capacities",
      "Smooth ±1% voltage regulation safe for inverter ACs & appliances",
      "Automatic high/low voltage trip & surge protection",
      "Sizing, installation & warranty support by Powerforce",
    ],
    specs: [
      ["Product Line", "Servo Stabilizer for Home"],
      ["Capacity Range", "3 kVA – 20 kVA"],
      ["Phase Configuration", "Single Phase (3-Phase home models available)"],
      ["Cooling Method", "Natural Air-Cooled"],
      ["Output Voltage", "230 V AC ±1%"],
      ["Efficiency", "> 98%"],
      ["Protections", "High/Low Voltage cut-off, Overload & Time-delay protection"],
      ["Installation & Support", "Site load check, installation & service by Powerforce"],
    ],
  },
  {
    slug: "industrial-servo-voltage-stabilizer",
    name: "Industrial Servo Voltage Stabilizer",
    capacity: "15 kVA – 1500 kVA",
    phase: "3-Phase Industrial",
    summary:
      "Rugged air-cooled and oil-cooled industrial servo voltage stabilizers engineered for continuous-duty factories, CNC/VMC lines, textile mills, and process plants.",
    about:
      "Industrial Servo Voltage Stabilizers are built for harsh factory power environments where heavy inductive loads, welding machines, and utility grid swings cause frequent equipment tripping. Featuring heavy-duty copper-wound buck-boost transformers, industrial-grade dimmers, and microprocessor protection, they deliver uninterrupted ±1% voltage stability to keep production lines running at peak efficiency.",
    whoShouldChoose:
      "Ideal for CNC/VMC machining centers, plastic extrusion, textile & spinning mills, pharmaceutical plants, printing presses, and continuous process industries.",
    features: [
      "Heavy-duty copper-wound buck-boost & variac assembly for 24/7 duty",
      "Available in both Air-Cooled and BS:335 Oil-Cooled configurations",
      "Handles unbalanced three-phase factory loads with ±1% accuracy",
      "120% short-time overload endurance with MCCB & bypass switchgear",
      "Protects against single-phasing, phase reversal, surges & neutral failure",
      "Reduces motor heating, Maximum Demand (MDI), and breakdown downtime",
    ],
    highlights: [
      "15 kVA – 1500 kVA industrial three-phase range",
      "Air-cooled & oil-cooled options for indoor or outdoor plant rooms",
      "Zero waveform distortion & >98% operating efficiency",
      "Turnkey sizing, commissioning & 24/7 AMC support by Powerforce",
    ],
    specs: [
      ["Product Line", "Industrial Servo Voltage Stabilizer"],
      ["Capacity Range", "15 kVA – 1500 kVA"],
      ["Phase Configuration", "Three Phase (Unbalanced / Balanced)"],
      ["Cooling Options", "Natural Air-Cooled / BS:335 Oil-Cooled"],
      ["Output Voltage", "415 V AC ±1% (L-L)"],
      ["Overload Capacity", "120%"],
      ["Efficiency", "> 98%"],
      [
        "Protections",
        "Single-phasing, Phase-reversal, High/Low Voltage, Overload & Surge Protection",
      ],
      ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
    ],
  },
  {
    slug: "digital-servo-voltage-stabilizer",
    name: "Digital Servo Voltage Stabilizer",
    capacity: "3 kVA – 500 kVA",
    phase: "1-Phase & 3-Phase Digital",
    summary:
      "Microprocessor-controlled digital servo voltage stabilizer with real-time LCD/LED VIF metering, programmable trip limits, and timestamped fault diagnostics.",
    about:
      "The Digital Servo Voltage Stabilizer pairs proven servo-motorized voltage regulation with an intelligent microprocessor digital control card. Operators get instant visibility into input/output voltages, load currents, frequency, and fault history on a bright digital display—enabling faster diagnostics, tighter ±1% regulation, and reliable protection for sensitive commercial and industrial equipment.",
    whoShouldChoose:
      "Recommended for modern factories, diagnostic labs, IT/server rooms, printing units, and commercial facilities that require digital metering and programmable protection.",
    features: [
      "Microprocessor-based digital control card for ±1% voltage accuracy",
      "Digital LCD/LED display for input/output voltage, current & frequency",
      "Programmable high/low voltage trip thresholds and time-delay settings",
      "Auto/Manual operating modes with front-panel status indicators",
      "Built-in fault memory & trip alerts for rapid field troubleshooting",
      "Available in single-phase (3–20 kVA) and three-phase (10–500 kVA) models",
    ],
    highlights: [
      "3 kVA – 500 kVA single-phase & three-phase digital models",
      "Microprocessor digital control with real-time VIF metering",
      "±1% output regulation & >98% efficiency",
      "Supplied, commissioned & serviced by Powerforce",
    ],
    specs: [
      ["Product Line", "Digital Servo Voltage Stabilizer"],
      ["Capacity Range", "3 kVA – 500 kVA"],
      ["Phase Configuration", "Single Phase & Three Phase"],
      ["Control & Display", "Microprocessor-based Digital LCD/LED Display"],
      ["Output Voltage", "230 V AC (1Ø) / 415 V AC (3Ø) ±1%"],
      ["Efficiency", "> 98%"],
      ["Operating Mode", "Auto / Manual selectable"],
      ["Protections", "High/Low Voltage, Overload, Single-phasing & Surge Protection"],
      ["Installation & Support", "Site survey, kVA sizing, commissioning & AMC by Powerforce"],
    ],
  },
  {
    slug: "comtech-servo-voltage-stabilizer-3-phase",
    name: "Comtech Servo Voltage Stabilizer (3-Phase)",
    capacity: "6 kVA – 2000 kVA",
    phase: "3-Phase Air / Oil Cooled",
    summary:
      "Comtech 3-phase servo voltage stabilizer (6–100 kVA Air Cooled, 50–2000 kVA Oil Cooled) with >98% efficiency, up to 60 V/sec correction speed, and 10 ms response time.",
    about:
      "Engineered with a specially designed high-performance controller-based control circuit, the Comtech 3-Phase Servo Voltage Stabilizer delivers ±1% accuracy from no load to full load with true reproduction of input waveform and plug-and-play single control card serviceability.",
    whoShouldChoose:
      "Ideal for industrial plants, CNC/VMC machinery, laser cutters, printing presses, and commercial facilities needing 6 kVA to 2000 kVA three-phase voltage stabilization.",
    features: [
      "6 kVA to 100 kVA Air Cooled & 50 kVA to 2000 kVA Oil Cooled (3-Phase)",
      "Fast correction speed up to 60 V/sec with 10 ms response time",
      "High efficiency > 98% and ±1% accuracy from no load to full load",
      "Auto / Manual operation facility with plug-and-play single control card",
      "All parameters (O/P V, I/P V, high/low cut-off, time delay, overload) settable from front control",
      "300% short-circuit withstand for 250 ms & Class F insulation",
    ],
    highlights: [
      "300–460 V / 340–480 V / 360–460 V AC 3-Phase 50 Hz input options",
      "380 to 415 V AC adjustable output (±1% regulation)",
      "Low/high voltage, single-phasing, overload, short-circuit & MCB/MCCB protection",
      "Optional input bypass switch for emergency bypass",
    ],
    specs: [
      ["Product Line", "Comtech Servo Voltage Stabilizer (3-Phase)"],
      ["Capacity", "6–100 kVA Air Cooled / 50–2000 kVA Oil Cooled (3-Phase)"],
      ["Input Voltage Range", "300–460 V, 340–480 V, 360–460 V AC 3-Phase 50 Hz"],
      ["System & Frequency", "4 Wire · 47 to 53 Hz"],
      ["Output Voltage Adjustable", "380 to 415 V AC (± 1% regulation)"],
      ["Speed of Correction", "Up to 60 V/sec (10 ms response)"],
      ["Overload & Short Circuit", "1.2× Overload · 300% for 250 ms short circuit"],
      ["Insulation & Climate", "Class F · 0 to 55°C · 90% RH non-condensing at 50°C"],
      [
        "Cooling & Mode",
        "Natural Air Cooled (up to 100 kVA) / Oil Cooled (up to 2000 kVA) · Auto/Manual",
      ],
      [
        "Protection",
        "Low/High Voltage, Single Phasing, Overload, Short-circuit & MCB/MCCB at Input",
      ],
      ["Optional Features", "Bypass switch at input for emergency bypass"],
    ],
  },
  {
    slug: "comtech-servo-voltage-stabilizer-1-phase",
    name: "Comtech Servo Voltage Stabilizer (1-Phase)",
    capacity: "1 kVA – 20 kVA",
    phase: "1-Phase Air Cooled",
    summary:
      "Comtech 1-phase air-cooled servo voltage stabilizer (1 kVA to 20 kVA) with 110–270 V / 140–270 V / 170–270 V input options and 220–240 V AC ±1% output.",
    about:
      "Designed for single-phase commercial, medical, and office loads, the Comtech 1-Phase Servo Voltage Stabilizer provides 3-wire (P, N + E) protection with up to 60 V/sec correction speed, Class F insulation, and true reproduction of input waveform.",
    whoShouldChoose:
      "Ideal for clinics, labs, offices, and single-phase equipment requiring 1 kVA to 20 kVA air-cooled voltage regulation.",
    features: [
      "1 kVA to 20 kVA Air Cooled single-phase capacities",
      "Wide input voltage windows: 110–270 V, 140–270 V, or 170–270 V",
      "220 to 240 V AC adjustable output (±1% regulation)",
      "Fast correction speed up to 60 V/sec & Class F insulation",
      "Fully Automatic / Manual mode with 1.2× overload capacity",
      "Low/high voltage, overload, short-circuit & input MCB protection",
    ],
    highlights: [
      "1 kVA – 20 kVA Air Cooled (3 Wire: P, N + E)",
      "47 to 53 Hz input frequency · 0 to 55°C ambient",
      "True reproduction of input waveform",
      "Optional input bypass switch for emergency bypass",
    ],
    specs: [
      ["Product Line", "Comtech Servo Voltage Stabilizer (1-Phase)"],
      ["Capacity", "1 kVA to 20 kVA Air Cooled"],
      ["Input Voltage Range", "110–270 V, 140–270 V, 170–270 V"],
      ["System & Frequency", "3 Wire (P, N + E) · 47 to 53 Hz"],
      ["Output Voltage Adjustable", "220 to 240 V AC (± 1% regulation)"],
      ["Speed of Correction", "Up to 60 V/sec"],
      ["Overload & Insulation", "1.2× Overload · Class F · 0 to 55°C"],
      ["Mode & Waveform", "Fully Automatic / Manual · True Reproduction of Input"],
      ["Protection", "Low/High Voltage, Overload, Short-circuit & MCB at Input"],
      ["Optional Features", "Bypass switch at input for emergency bypass"],
    ],
  },
];

export const Route = createFileRoute("/products/servo-stabilizer/")({
  head: () => ({
    meta: [
      { title: "Servo Voltage Stabilizers | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Air-cooled, oil-cooled, single-phase, three-phase, and digital servo voltage stabilizers manufactured and supported by Powerforce.",
      },
    ],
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
