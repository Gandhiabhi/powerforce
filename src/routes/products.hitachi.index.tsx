import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const hitachiImages: Record<string, string> = {
  "single-phase-industrial-ups": "/hitachi/single-phase-industrial.jpg",
  "three-phase-industrial-ups": "/hitachi/three-phase-industrial.jpg",
  "stallion-battery-charger": "/hitachi/stallion-dc-ups.jpg",
  "itpower-online-ups": "/hitachi/itpower-online.jpg",
  "diesel-rotary-ups": "/hitachi/drups.jpg",
};

export interface HitachiVariant {
  slug: string;
  name: string;
  capacity: string;
  image: string;
  summary: string;
  specs?: Array<[string, string]>;
}

export interface HitachiProduct {
  slug: string;
  name: string;
  capacity: string;
  phase: string;
  topology: string;
  summary: string;
  variants: HitachiVariant[];
}

export const hitachiProducts: HitachiProduct[] = [
  {
    slug: "single-phase-industrial-ups",
    name: "Single Phase Industrial UPS System",
    capacity: "5 – 250 kVA",
    phase: "3Ø Input – 1Ø Output",
    topology: "SCR / IGBT Rectifier + IGBT PWM Inverter",
    summary:
      "Dependable 3-to-1 phase industrial UPS built for refineries, power plants, oil & gas, and continuous process lines.",
    variants: [
      {
        slug: "i4-series-industrial-ups",
        name: "i4 Series Industrial UPS",
        capacity: "5 – 250 kVA",
        image: "/hitachi/i4.jpg",
        summary:
          "SCR 6-pulse (optional 12-pulse) rectifier with high-frequency IGBT PWM inverter and DSP control.",
        specs: [
          ["Model", "Hitachi Hi-Rel i4 Series Industrial UPS"],
          ["Capacity Range", "5 – 250 kVA"],
          ["Phase Configuration", "3Ø Input – 1Ø Output"],
          ["Topology", "SCR 6-Pulse (opt. 12-Pulse) Rectifier + High-Frequency IGBT PWM Inverter"],
          [
            "Control & Monitoring",
            "DSP-based control, redundant control PSU, LED mimic & LCD, RS485 interface",
          ],
          [
            "Key Protection",
            "Specially designed output transformer, high branch fast-acting fuse clearing, programmable static switch",
          ],
          [
            "Applications",
            "Refineries, petrochemicals, power generation, pipelines, steel, process industries",
          ],
        ],
      },
      {
        slug: "i4et-industrial-ups",
        name: "i4et Industrial UPS",
        capacity: "5 – 40 kVA (scalable to 120 kVA)",
        image: "/hitachi/i4et.jpg",
        summary:
          "IGBT Active Front-End PWM rectifier & inverter with built-in isolation transformer and THDi <5%.",
        specs: [
          ["Model", "Hitachi Hi-Rel i4et Industrial UPS"],
          ["Capacity Range", "5, 10, 20, 30 & 40 kVA (N+1 scalable up to 120 kVA)"],
          ["Phase Configuration", "3Ø Input – 1Ø Output"],
          [
            "Topology",
            "IGBT Active Front-End (AFE) PWM Rectifier + IGBT Inverter + Built-in Isolation Transformer",
          ],
          ["Input Power Factor / THDi", "0.99 Input PF; Low THDi <5%"],
          [
            "Load & Maintenance",
            "3:1 crest factor load compatible, front-accessible design, manual bypass with padlock",
          ],
          ["Applications", "DCS, SCADA, PLC/Automation, field instruments, utilities/lighting"],
        ],
      },
      {
        slug: "i4eti-industrial-ups",
        name: "i4eti Industrial UPS",
        capacity: "5 – 250 kVA",
        image: "/hitachi/i4eti.jpg",
        summary:
          "IGBT rectifier & inverter with built-in I/P & O/P galvanic isolation transformer and IP42 enclosure.",
        specs: [
          ["Model", "Hitachi Hi-Rel i4eti Industrial UPS"],
          ["Capacity Range", "5 – 250 kVA"],
          ["Phase Configuration", "3Ø Input – 1Ø Output"],
          [
            "Topology",
            "IGBT Rectifier & Inverter with Built-in I/P & O/P Galvanic Isolation Transformer",
          ],
          ["Ambient & Enclosure", "50 °C ambient design, IP42 enclosure protection"],
          [
            "Redundancy & Diagnostics",
            "1+1 parallel redundancy, 999 alarms memory, intelligent BMS, 3:1 crest factor load",
          ],
          [
            "Applications",
            "Refineries, petrochemicals, power generation, pipelines, steel, critical data processing",
          ],
        ],
      },
    ],
  },
  {
    slug: "three-phase-industrial-ups",
    name: "Three Phase Industrial UPS System",
    capacity: "10 – 600 kVA",
    phase: "3Ø Input – 3Ø Output",
    topology: "SCR 6/12-Pulse & IGBT Active Front-End",
    summary:
      "High-capacity 3-phase industrial UPS built for heavy manufacturing, plant automation, and mission-critical loads.",
    variants: [
      {
        slug: "i6-series-industrial-ups",
        name: "i6 Series Industrial UPS",
        capacity: "10 – 500 kVA",
        image: "/hitachi/i6.jpg",
        summary:
          "SCR 6/12-pulse rectifier with dual-core 32-bit floating DSP and CAN bus architecture.",
        specs: [
          ["Model", "Hitachi Hi-Rel i6 Series Industrial UPS"],
          ["Capacity Range", "10 – 500 kVA"],
          ["Phase Configuration", "3Ø Input – 3Ø Output"],
          ["Topology", "SCR 6-Pulse (opt. 12-Pulse) Rectifier + High-Frequency IGBT PWM Inverter"],
          ["Control Architecture", "Dual-core 32-bit floating DSP & high-speed CAN bus"],
          [
            "Input PF & Battery",
            "Unity input PF, temperature-compensated charging, intelligent BMS",
          ],
          [
            "Applications",
            "Plastic, packaging, textile, automotive, F&B, FMCG, pharma & data centres",
          ],
        ],
      },
      {
        slug: "i6e-industrial-ups",
        name: "i6e Industrial UPS",
        capacity: "30 – 500 kVA",
        image: "/hitachi/i6e.jpg",
        summary:
          "Transformerless IGBT rectifier & inverter (VFI-SS-11 IEC 62040-3) with THDi <3% and unity PF.",
        specs: [
          ["Model", "Hitachi Hi-Rel i6e Industrial UPS"],
          ["Capacity Range", "30 – 500 kVA (parallel/N+1 up to 8 units)"],
          ["Phase Configuration", "3Ø Input – 3Ø Output"],
          ["Topology", "Transformerless IGBT Rectifier & Inverter (VFI-SS-11 IEC 62040-3)"],
          ["Input PF / THDi", "Unity Input PF; Low THDi <3%"],
          [
            "Industrial Grade",
            '6–8x DOL motor starting in-rush, G3 conformal PCB coating, 7" touch LCD (opt.)',
          ],
          ["Applications", "Manufacturing, automation, packaging, textile, pharma & data centres"],
        ],
      },
      {
        slug: "i6et-industrial-ups",
        name: "i6et Industrial UPS",
        capacity: "30 – 600 kVA",
        image: "/hitachi/i6et.jpg",
        summary:
          "IGBT rectifier & inverter with inbuilt galvanic isolation transformer, THDi <3% and unity PF.",
        specs: [
          ["Model", "Hitachi Hi-Rel i6et Industrial UPS"],
          ["Capacity Range", "30 – 600 kVA"],
          ["Phase Configuration", "3Ø Input – 3Ø Output"],
          [
            "Topology",
            "IGBT Rectifier & Inverter + Inbuilt Galvanic Isolation Transformer (VFI-SS-11)",
          ],
          ["Input PF / THDi", "Unity Input PF; Low THDi <3%"],
          [
            "Protection & Display",
            'G3 conformal PCB coating, bi-directional static switch, manual bypass, 7" TFT touch (opt.)',
          ],
          [
            "Applications",
            "Heavy industrial plants, automotive, glass & ceramic, pharma & data centres",
          ],
        ],
      },
    ],
  },
  {
    slug: "stallion-battery-charger",
    name: "Stallion Battery Charger (DC UPS)",
    capacity: "24V – 220V DC (up to 1200 A)",
    phase: "DC UPS / Battery Charger",
    topology: "Thyristor-based with DSP Controls",
    summary:
      "Industrial DC UPS and battery charger systems for substations, switchgear, power plants, and telecom sites.",
    variants: [
      {
        slug: "stallion-battery-charger-dc-ups",
        name: "Stallion Battery Charger (DC UPS)",
        capacity: "24V – 220V DC, up to 1200 A",
        image: "/hitachi/stallion-dc-ups.jpg",
        summary:
          "Thyristor-based DSP-controlled DC charger compatible with VRLA, NiCd, and Gel batteries.",
      },
    ],
  },
  {
    slug: "itpower-online-ups",
    name: "itPower Online UPS System",
    capacity: "1 – 500 kVA",
    phase: "Single & Three Phase",
    topology: "True Double-Conversion Online",
    summary:
      "Compact and modular online UPS systems for offices, server rooms, healthcare labs, and enterprise data centres.",
    variants: [
      {
        slug: "ip11-series-itpower-ups",
        name: "IP 11 Series itPower UPS",
        capacity: "1 – 3 kVA (1:1)",
        image: "/hitachi/ip11.jpg",
        summary:
          "Compact PFC & IGBT high-frequency double-conversion online UPS with ECO mode and cold start.",
        specs: [
          ["Model", "Hitachi Hi-Rel itPower IP11 Series"],
          ["Capacity Range", "1 – 3 kVA (1:1)"],
          ["Phase Configuration", "1Ø Input – 1Ø Output"],
          ["Topology", "High-Frequency True Double-Conversion Online (PFC & IGBT)"],
          ["Features", "ECO mode, cold start, EMI/RFI filter, configurable with/without battery"],
          ["Communications", "Smart RS-232 (optional SNMP & Modbus card)"],
          [
            "Applications",
            "Small servers, ATMs, routers, workstations, medical & security systems",
          ],
        ],
      },
      {
        slug: "hs11-series-itpower-ups",
        name: "HS11 Series itPower UPS",
        capacity: "6 – 10 kVA (1:1)",
        image: "/hitachi/hs11.jpg",
        summary:
          "High-frequency double-conversion online UPS with 300,000 hrs MTBF and variable DC link.",
        specs: [
          ["Model", "Hitachi Hi-Rel itPower HS11 Series"],
          ["Capacity Range", "6 – 10 kVA (1:1)"],
          ["Phase Configuration", "1Ø Input – 1Ø Output"],
          ["Topology", "High-Frequency True Double-Conversion Online (PFC & IGBT)"],
          ["Reliability", "MTBF 300,000 hrs, variable DC link for extended backup, ECO mode"],
          ["Communications", "Smart RS-232 with monitoring software"],
          ["Applications", "Corporate networks, servers, healthcare, ATMs & process automation"],
        ],
      },
      {
        slug: "hs31-series-itpower-ups",
        name: "HS31 Series itPower UPS",
        capacity: "10 – 20 kVA (3:1)",
        image: "/hitachi/hs31.jpg",
        summary:
          "3:1 / 1:1 DSP online double-conversion UPS with wide 208–478 VAC input and 18A charger.",
        specs: [
          ["Model", "Hitachi Hi-Rel itPower HS31 Series"],
          ["Capacity Range", "10 – 20 kVA (3:1 / 1:1 operation)"],
          ["Phase Configuration", "3Ø Input – 1Ø Output"],
          ["Input Voltage / Frequency", "208 – 478 VAC, 40 – 70 Hz (50/60 Hz converter mode)"],
          [
            "Battery & Charger",
            "16/18/20 pcs battery optimization; settable charging current up to 18A",
          ],
          ["Features", "Optional parallel function, ECO mode, maintenance switch, cold start"],
          ["Applications", "Small data centres, corporate offices, malls & laboratories"],
        ],
      },
      {
        slug: "hs33-series-itpower-ups",
        name: "HS33 Series itPower UPS",
        capacity: "10 – 40 kVA (3:3)",
        image: "/hitachi/hs33.jpg",
        summary: "Full DSP double-conversion 3-phase UPS with up to 96% efficiency and THDi <3%.",
        specs: [
          ["Model", "Hitachi Hi-Rel itPower HS33 Series"],
          ["Capacity Range", "10 – 40 kVA (3:3)"],
          ["Phase Configuration", "3Ø Input – 3Ø Output"],
          ["Efficiency & Power Factor", "Up to 96% efficiency; >0.99 Input PF; THDi <3%"],
          ["Control & Safety", "Full DSP control, active PFC, EPO, maintenance bypass, ECO mode"],
          ["Communications", "SNMP + USB + RS-232, adjustable battery numbers"],
          ["Applications", "Small data centres, colocation, corporate offices, warehouses & labs"],
        ],
      },
      {
        slug: "hm33-series-itpower-ups",
        name: "HM33 Series itPower UPS",
        capacity: "60 – 500 kVA (3:3)",
        image: "/hitachi/hm33.jpg",
        summary:
          "Modular hot-swappable N+X enterprise UPS parallelable up to 30 modules with smart sleep.",
        specs: [
          ["Model", "Hitachi Hi-Rel itPower HM33 Series"],
          ["Capacity Range", "60 – 500 kVA (3:3), parallel up to 30 modules"],
          ["Phase Configuration", "3Ø Input – 3Ø Output"],
          ["Topology", "Modular Hot-Swappable Double-Conversion Online (Inherent N+X Redundancy)"],
          [
            "Features",
            "Wide input voltage & frequency range, smart sleep function, compact footprint",
          ],
          [
            "Applications",
            "Internet Data Centres (IDCs), ISPs, corporate offices & computer rooms",
          ],
        ],
      },
    ],
  },
  {
    slug: "diesel-rotary-ups",
    name: "Diesel Rotary UPS (DRUPS)",
    capacity: "500 – 3000 kVA (up to 12 modules)",
    phase: "Three Phase",
    topology: "Kinetic Energy Flywheel + Diesel Engine (Up to 97% Efficiency)",
    summary:
      "Battery-free kinetic energy and diesel rotary UPS for hyperscale data centres, hospitals, and continuous industrial loads.",
    variants: [
      {
        slug: "diesel-rotary-ups-drups",
        name: "HITEC PowerPRO (DRUPS)",
        capacity: "500 – 3000 kVA (PowerPRO 2700 / 3600)",
        image: "/hitachi/drups.jpg",
        summary:
          "Integrated flywheel + diesel generator with 40–60% smaller footprint and QMS remote monitoring.",
      },
    ],
  },
];

export const Route = createFileRoute("/products/hitachi/")({
  head: () => ({
    meta: [
      { title: "Hitachi Hi-Rel UPS | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Hitachi Hi-Rel industrial online UPS systems, i4/i6 series, itPower UPS, Stallion DC chargers, and DRUPS solutions supplied across Gujarat & India.",
      },
    ],
  }),
  component: HitachiPage,
});

function HitachiPage() {
  return (
    <Page
      title="Hitachi Hi-Rel UPS"
      sub="Industrial, itPower online, DC UPS, and rotary UPS systems engineered for mission-critical reliability."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {hitachiProducts.map((item) => (
          <Link
            key={item.slug}
            to="/products/hitachi/$slug"
            params={{ slug: item.slug }}
            className={`${card} group flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md`}
          >
            <div>
              <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                <img
                  src={hitachiImages[item.slug] ?? "/hitachi/single-phase-industrial.jpg"}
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
        ))}
      </div>
    </Page>
  );
}
