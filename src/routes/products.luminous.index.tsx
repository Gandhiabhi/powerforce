import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const luminousImages: Record<string, string> = {
  "luminous-lb-series-ups": "/luminous/luminous-lb-series-ups.png",
  "luminous-lb1000xl-lb2000xl": "/luminous/luminous-lb1000xl-lb2000xl.jpg",
  "luminous-ldin-series-online-ups": "/luminous/luminous-ldin-series-online-ups.jpg",
  "luminous-online-ups-ld-series": "/luminous/luminous-online-ups-ld-series.png",
  "luminous-ldt-series-isolation-ups": "/luminous/luminous-ldt-series-isolation-ups.jpg",
  "luminous-pro-10k-20k-3phase-ups": "/luminous/luminous-pro-10k-20k-3phase-ups.jpg",
};

export const luminousProducts = [
  {
    slug: "luminous-lb-series-ups",
    name: "Luminous LB Series Line Interactive UPS",
    capacity: "600 VA – 1000 VA",
    phase: "Single Phase",
    summary:
      "Line-interactive UPS (LB600UNO, LB600PRO, LB800UNO, LB1000PRO) with Smart Charge, 140–300 VAC wide input window, AVR, cold start, and 94% efficiency.",
    about:
      "Luminous LB Series Line Interactive UPS systems protect desktops, routers, CCTV DVRs, and small office equipment from surges, brownouts, and blackouts with MOSFET-PWM technology, automatic voltage regulation, and generator compatibility.",
    features: [
      "Models: LB600UNO (600VA/360W), LB600PRO (600VA/360W), LB800UNO (800VA/480W), LB1000PRO (1000VA/600W)",
      "Smart Charge + Intelligent Continuous Charging for longer battery life",
      "Wide input voltage window: 140–300 VAC with Automatic Voltage Regulation (AVR)",
      "Cold start capable, generator compatible & fire-resistant enclosure",
      "94% efficiency with 4–8 ms typical transfer time",
    ],
    specs: [
      ["Models", "LB600UNO / LB600PRO / LB800UNO / LB1000PRO"],
      ["Capacity", "600 VA (360 W) / 800 VA (480 W) / 1000 VA (600 W)"],
      ["Input Voltage Range", "230 VAC (140–300 VAC), 50 Hz Auto Sensing"],
      ["Output Regulation", "230 V ± 10% (Simulated Sine Wave, 4–8 ms transfer)"],
      ["Battery", "12V/7.2Ah × 1 (600VA) / 12V/7.2Ah × 2 (800VA, 1000VA)"],
      ["Efficiency & Noise", "94% · Less than 40 dB"],
      ["Warranty", "2 Years Electronics · 1–2 Years Battery"],
    ] as Array<[string, string]>,
  },
  {
    slug: "luminous-lb1000xl-lb2000xl",
    name: "Luminous LB1000XL & LB2000XL UPS",
    capacity: "1000 VA – 2000 VA",
    phase: "Single Phase",
    summary:
      "Flexible long-backup Line Interactive UPS (1000 VA / 600 W & 2000 VA / 1200 W) with selectable 5A/10A/15A/20A charging and Tubular/SMF battery modes.",
    about:
      "Engineered for SOHOs, diagnostic labs, print shops, and retail stores needing extended backup in weak-grid areas, LB1000XL and LB2000XL feature a high-capacity charger, buck-boost AVR, and 40–70 Hz generator compatibility.",
    features: [
      "Selectable charging current: 5A / 10A / 15A / 20A",
      "Tubular / SMF battery selection modes for flexible external battery sizing",
      "140–300 VAC input window with 40–70 Hz gen-set compatibility",
      "Buck-boost AVR, auto restart, off-mode charging & cold start",
    ],
    specs: [
      ["Models", "LB1000XL (1000 VA / 600 W) · LB2000XL (2000 VA / 1200 W)"],
      ["Input Voltage Range", "220/230 VAC (140–300 VAC), 50 Hz"],
      ["Output Regulation", "220/230 VAC ±10% (4–8 ms transfer)"],
      ["Battery Voltage & Charge", "12 VDC / 24 VDC · 5A/10A/15A/20A adjustable"],
      ["Dimensions & Weight", "395 × 145 × 220 mm · 9.0 kg / 13.5 kg"],
    ] as Array<[string, string]>,
  },
  {
    slug: "luminous-ldin-series-online-ups",
    name: "Luminous LDIN Series Online UPS (LD1000IN / 2000IN / 3000IN)",
    capacity: "1 – 3 kVA",
    phase: "Single Phase",
    summary:
      "True double-conversion 1/2/3 kVA Online UPS with internal batteries, 0.8 output PF, pure sine wave output, and ECO mode.",
    about:
      "The Luminous LDIN Series provides zero-transfer-time double-conversion protection with internal VRLA batteries for computers, servers, networking switches, AV studios, and workstations.",
    features: [
      "True double-conversion with microprocessor control",
      "Input PF ≥ 0.99 & Output PF 0.8",
      "Wide input voltage (110–300 V) with ECO mode (up to 96% efficiency)",
      "Smart RS-232/USB & optional SNMP management",
    ],
    specs: [
      ["Models", "LD1000IN (800W) · LD2000IN (1600W) · LD3000IN (2400W)"],
      ["Input Voltage & PF", "110–300 VAC · PF ≥ 0.99 · 40–70 Hz"],
      ["Output Voltage & THD", "200/208/220/230/240 VAC ±1% · ≤3% THD linear"],
      ["Transfer Time", "Zero (AC to DC) · 4 ms typical (Inverter to Bypass)"],
      ["Internal Battery", "12V/7Ah × 3 (1kVA) · 12V/7Ah × 6 (2kVA) · 12V/9Ah × 6 (3kVA)"],
      ["Efficiency", "86–90% AC Mode · 93–96% ECO Mode"],
    ] as Array<[string, string]>,
  },
  {
    slug: "luminous-online-ups-ld-series",
    name: "Luminous Online UPS (LD1000 – LD10000)",
    capacity: "1 – 10 kVA",
    phase: "Single Phase",
    summary:
      "Long-run true double-conversion Online UPS (1, 2, 3, 6 & 10 kVA) with selectable charging current, automatic bypass, and EPO.",
    about:
      "Designed for server closets, enterprise servers, ATMs, and industrial environments, the Luminous LD Series offers 1 kVA to 10 kVA long-run backup with flexible VRLA battery bank support and SNMP monitoring.",
    features: [
      "1 kVA to 10 kVA true double-conversion Online UPS",
      "Selectable charging current (1A/2A/3A/4A/6A; 12A on LD2000 Plus)",
      "Wide input voltage (110–300 VAC) & generator compatible",
      "Automatic bypass, Emergency Power Off (EPO) & SNMP slot",
    ],
    specs: [
      ["Models", "LD1000 / LD2000 / LD3000 / LD6000 / LD10000"],
      ["Capacity", "1000 VA (800W) up to 10000 VA (8000W)"],
      ["Output Voltage & THD", "200/208/220/230/240 VAC ±1% · ≤3% THD linear"],
      ["Efficiency", "88–93% AC Mode · 83–91% Battery Mode"],
      ["Battery & Charging", "VRLA (3 / 6 / 16 pcs) · 1A–6A selectable"],
      ["Management", "Smart RS-232/USB & Optional SNMP Card"],
    ] as Array<[string, string]>,
  },
  {
    slug: "luminous-ldt-series-isolation-ups",
    name: "Luminous LDT Series Online UPS with Isolation",
    capacity: "1 – 10 kVA",
    phase: "Single Phase",
    summary:
      "Online UPS with built-in output galvanic isolation transformer (LD1000T–LD10000T), coated PCBAs, and 0–50°C wide temperature operation.",
    about:
      "The Luminous LDT Series combines double-conversion online topology with a built-in output isolation transformer and fully coated PCBAs for medical, life-support, printing, and harsh industrial environments.",
    features: [
      "Built-in galvanic isolation transformer at output",
      "Models: LD1000T, LD2000T, LD3000T (1–3 kVA) & LD6000T, LD10000T (6–10 kVA)",
      "Fully coated PCBAs & wide 0–50°C operating temperature",
      "Built-in maintenance bypass switch (6–10 kVA) & 0.8 PF",
    ],
    specs: [
      ["Models", "LD1000T / LD2000T / LD3000T / LD6000T / LD10000T"],
      ["Capacity", "1000 VA (800W) up to 10 kVA (8 kW)"],
      ["Output Voltage & THD", "208/220/230/240 VAC ±1% · ≤3% THD linear"],
      ["Battery System", "SMF & Tubular · 41 VDC / 109.4 VDC / 192 VDC (16 pcs)"],
      ["Operating Temp & Noise", "0–50°C · < 55–60 dBA @ 1m"],
    ] as Array<[string, string]>,
  },
  {
    slug: "luminous-pro-10k-20k-3phase-ups",
    name: "Luminous PRO 10K & 20K Three-Phase Online UPS",
    capacity: "10 – 20 kVA",
    phase: "3-Phase In / 1-Phase or 3-Phase Out",
    summary:
      "Enterprise 3-phase double-conversion Online UPS (LD10K3P1P, LD10K3P3P, LD20000, LD20000S) with 0.9 PF, DSP control, and N+X parallel redundancy.",
    about:
      "Built for SOHO enterprise, medium-to-large IT, and industrial workloads, the Luminous PRO 10K and 20K series deliver 0.9 output power factor, active PFC across all phases, ECO mode (up to 97%), and maintenance bypass.",
    features: [
      "10 kVA (9000 W) & 20 kVA (18000 W) in 3:1 and 3:3 phase configurations",
      "True double-conversion with DSP technology & 0.9 output PF",
      "Active PFC in all phases (≥ 0.99) & 50/60 Hz frequency converter mode",
      "EPO, maintenance bypass, SNMP+USB+RS-232 & optional N+X parallel",
    ],
    specs: [
      ["Models", "LD10K3P1P / LD10K3P3P (10 kVA) · LD20000 / LD20000S (20 kVA)"],
      ["Phase Configuration", "3-Phase In / 1-Phase Out or 3-Phase Out"],
      ["Input Voltage", "3 × 400 VAC (3Ph+N) · 190–520 VAC @ 50% load"],
      ["Output Voltage & THD", "208–240 VAC or 3 × 400 VAC ±1% · ≤2% THD linear"],
      ["Efficiency", "89–91.5% AC Mode · up to 97% ECO Mode"],
      ["DC Bus & Charging", "273 VDC ±1% (18–20 batteries) · 8A–10A max"],
    ] as Array<[string, string]>,
  },
];

export const Route = createFileRoute("/products/luminous/")({
  head: () => ({
    meta: [
      { title: "Luminous UPS | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Luminous online & commercial UPS systems (LB, LD, LDT, LDIN, and PRO series) supplied and serviced by Powerforce Energy Solution.",
      },
    ],
  }),
  component: LuminousPage,
});

function LuminousPage() {
  return (
    <Page
      title="Luminous UPS"
      sub="Line-interactive, long-backup, and double-conversion Online UPS systems from 600 VA to 20 kVA."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {luminousProducts.map((item) => (
          <Link
            key={item.slug}
            to="/products/luminous/$slug"
            params={{ slug: item.slug }}
            className={`${card} group flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md`}
          >
            <div>
              <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                <img
                  src={luminousImages[item.slug] ?? "/products/online-ups.jpg"}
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
