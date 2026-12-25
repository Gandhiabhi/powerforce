import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const staticStabilizerImages: Record<string, string> = {
  "single-phase-static-voltage-stabilizer":
    "/static-stabilizer/single-phase-static-voltage-stabilizer.jpg",
  "three-phase-static-voltage-stabilizer":
    "/static-stabilizer/three-phase-static-voltage-stabilizer.png",
};

export interface StaticStabilizerProduct {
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

export const staticStabilizerProducts: StaticStabilizerProduct[] = [
  {
    slug: "three-phase-static-voltage-stabilizer",
    name: "Three Phase Static Voltage Stabilizer",
    capacity: "10 kVA – 200 kVA",
    phase: "3-Phase IGBT PWM DSP",
    summary:
      "Solid-state IGBT PWM DSP three-phase static voltage stabilizer (10–200 kVA) with direct AC-to-AC buck-boost switching, 20,000 V/sec correction speed, and independent phase control for unbalanced loads.",
    about:
      "Built on a high-speed dsPIC (Piccolo F28069) digital signal processing controller running 12.8 kHz ePWM switching, the Three Phase Static Voltage Stabilizer performs direct AC-to-AC voltage buck and boost without intermediate AC-DC conversion—maximizing efficiency (>97%) and eliminating mechanical brushes, variac motors, and moving parts. Using CT/VT sensing across input, output, load, and IGBT currents, it corrects fluctuating three-phase utility mains within 20 to 30 milliseconds while protecting CNC machines, laser cutters, medical equipment, and continuous process lines via soft start, electronic overload current limiting, Class-B 25 kA SPD, built-in emergency manual bypass, and automatic IGBT bypass.",
    whoShouldChoose:
      "Ideal for CNC and laser cutting machines, VMC centers, hospital imaging suites, pharmaceutical plants, cold storages, offset printing presses, engineering units, and rubber, paper, food, or oil processing facilities running sensitive three-phase loads.",
    features: [
      "Direct AC-to-AC IGBT PWM buck-boost switching with zero moving parts or brush wear",
      "Piccolo F28069 dsPIC DSP control at 12.8 kHz ePWM achieving 20–30 ms correction time (up to 20,000 V/sec)",
      "Independent per-phase closed-loop sensing suitable for unbalanced three-phase loads",
      "20 × 4 line backlit LCD showing L-L/L-N voltages, R-Y-B output amps, % load, kVA, Hz, and N-E volts",
      "Built-in 100-event fault recorder, phase reversal protection, single-phasing prevention & Class-B 25 kA SPD",
      "Built-in emergency manual bypass plus automatic system bypass under excessive IGBT current",
    ],
    highlights: [
      "10 kVA – 200 kVA three-phase range with ±1% regulation (415 V settable 380/400 V L-L)",
      "> 97% efficiency, zero waveform distortion, and zero load power-factor penalty",
      "Flexible ±15% / ±20% / ±25% input voltage windows across 47–65 Hz mains",
      "Soft start, overload current limiting & full installation/AMC support by Powerforce",
    ],
    specs: [
      ["Product Line", "Three Phase Static Voltage Stabilizer (IGBT PWM DSP)"],
      ["Rated Capacity", "10 kVA to 200 kVA"],
      [
        "Topology & Design",
        "IGBT-based PWM direct AC-AC buck-boost Static Stabilizer with output feedback",
      ],
      ["Phase Control", "Independent per-phase control; suitable for unbalanced three-phase loads"],
      ["Cooling Method", "Forced / Natural Air-Cooled"],
      [
        "DSP Control Architecture",
        "dsPIC (Piccolo F28069) DSP control system operating at 12.8 kHz ePWM",
      ],
      ["Correction Speed", "Up to 20,000 V/sec max (20 – 30 ms full correction time)"],
      ["Front Panel Controls", "Menu / Start / Stop / Log membrane keypad"],
      [
        "ON/OFF Operating Mode",
        "Manual Mode (Start/Stop) & user-settable Auto Mode with soft start",
      ],
      ["Input Voltage Range", "±15% / ±20% / ±25% of nominal designed voltage"],
      ["Input Frequency", "47 Hz – 65 Hz"],
      ["Input Short-Circuit Protection", "Suitably rated MCB / MCCB at input"],
      ["Input / Output Connection", "Heavy-duty nut-bolt terminal plate arrangement"],
      ["Output Voltage", "415 V 3-Phase AC (settable to 380 V / 400 V L-L)"],
      ["Output Voltage Regulation", "±1%"],
      ["Efficiency", "> 97%"],
      ["Output Waveform Distortion", "Nil (output waveform faithfully mirrors input waveform)"],
      ["Output Load PF Effect", "Nil (no derating or distortion on load power factor)"],
      ["Output Overload Protection", "CT-based electronic overload cut-off with current limiting"],
      ["Output Relay / Contactor", "Built-in output contactor / relay stage"],
      ["Indoor Enclosure Construction", "Indoor air-cooled industrial floor-standing cabinet"],
      ["Display Feature", "20 × 4 line backlit LCD display"],
      [
        "Parameters Monitored",
        "Input & Output Voltage (L-L & L-N), R-Y-B Amps, % Load, kVA, Hz & N-E Volts",
      ],
      [
        "Front Panel Features",
        "LED indicators for Input Normal, Output Normal, Phase Fault & Overload",
      ],
      ["Event Recorder Feature", "100-event fault condition error history log"],
      [
        "Protection Features",
        "Input & Output HV/LV cut-off, electronic overload, phase-reversal & single-phasing prevention",
      ],
      [
        "Bypass Feature (Manual & Auto)",
        "Built-in emergency manual bypass & automatic bypass on over-current to protect IGBT bridge",
      ],
      ["Surge Protection Device (SPD)", "Built-in Class-B 25 kA SPD"],
      ["EMI / RFI Filter Feature", "Optional EMI / RFI noise suppression filter"],
      ["Ambient Operating Temperature", "0°C to 50°C"],
      [
        "Installation & Support",
        "Site survey, kVA sizing, commissioning & preventive AMC by Powerforce",
      ],
    ],
  },
  {
    slug: "single-phase-static-voltage-stabilizer",
    name: "Single Phase Static Voltage Stabilizer",
    capacity: "3 kVA – 25 kVA",
    phase: "1-Phase IGBT PWM DSP",
    summary:
      "Compact maintenance-free single-phase IGBT PWM DSP static voltage stabilizer (3–25 kVA) delivering instant ±1% regulated 230 V AC (settable 220/240 V) with zero moving parts.",
    about:
      "Engineered for commercial equipment, medical analyzers, laboratory instruments, and CNC/office feeders on single-phase supply, the Single Phase Static Voltage Stabilizer converts fluctuating mains directly through a solid-state AC-to-AC IGBT PWM buck-boost stage under high-speed dsPIC DSP control. Without intermediate AC-DC conversion stages or servo carbon brushes, it provides maintenance-free operation, >97% efficiency, 20–30 ms response, soft start, input/output HV/LV trips, CT-based overload limiting, Class-B 25 kA surge protection, and automatic IGBT protection bypass.",
    whoShouldChoose:
      "Best suited for diagnostic imaging labs, hospital instrumentation, compact CNC/automation controllers, precision IT racks, printing machines, and commercial feeders requiring fast single-phase voltage stability between 3 kVA and 25 kVA.",
    features: [
      "Solid-state IGBT PWM direct AC-AC topology eliminates brush wear and relay arcing",
      "Piccolo F28069 dsPIC DSP control loop at 12.8 kHz ePWM with 20,000 V/sec correction rate",
      "Regulated 230 V AC output (field-settable 220 V / 240 V L-N) held within ±1%",
      "Crisp front-panel LED display for input/output voltage and output load current (Amps)",
      "Input/output HV & LV tripping, MCB/MCCB short-circuit protection & CT-based overload cut-off",
      "Built-in Class-B 25 kA SPD and automatic IGBT current-limit bypass (manual bypass optional)",
    ],
    highlights: [
      "3 kVA – 25 kVA single-phase range with zero waveform distortion & >97% efficiency",
      "20–30 ms voltage correction across ±15% / ±20% / ±25% input variation",
      "Menu / Set / Start / Stop front interface with Auto & Manual modes",
      "Compact air-cooled indoor enclosure supplied & serviced by Powerforce",
    ],
    specs: [
      ["Product Line", "Single Phase Static Voltage Stabilizer (IGBT PWM DSP)"],
      ["Rated Capacity", "3 kVA to 25 kVA"],
      [
        "Topology & Design",
        "IGBT-based PWM direct AC-AC buck-boost Static Stabilizer with output feedback",
      ],
      ["Cooling Method", "Air-Cooled"],
      [
        "DSP Control Architecture",
        "dsPIC (Piccolo F28069) DSP control system operating at 12.8 kHz ePWM",
      ],
      ["Correction Speed", "Up to 20,000 V/sec max (20 – 30 ms full correction time)"],
      ["Front Panel Controls", "Menu / Set / Start / Stop keypad"],
      [
        "ON/OFF Operating Mode",
        "Manual Mode (Start/Stop) & user-settable Auto Mode with soft start",
      ],
      ["Input Voltage Range", "±15% / ±20% / ±25% of nominal designed voltage"],
      ["Input Frequency", "47 Hz – 65 Hz"],
      ["Input Short-Circuit Protection", "Suitably rated MCB / MCCB at input"],
      ["Input / Output Connection", "Heavy-duty nut-bolt terminal plate arrangement"],
      ["Output Voltage", "230 V 1-Phase AC (settable to 220 V / 240 V L-N)"],
      ["Output Voltage Regulation", "±1%"],
      ["Efficiency", "> 97%"],
      ["Output Waveform Distortion", "Nil (output waveform matches input waveform)"],
      ["Output Load PF Effect", "Nil"],
      ["Output Overload Protection", "CT-based electronic overload cut-off with current limiting"],
      ["Output Relay / Contactor", "Built-in output relay / contactor"],
      ["Indoor Enclosure Construction", "Indoor air-cooled compact vertical tower enclosure"],
      ["Display Feature", "Bright digital LED display"],
      ["Parameters Monitored", "Input & Output Voltage and Output Current (Amps)"],
      ["Front Panel Features", "LED indicators for Input & Output status"],
      [
        "Protection Features",
        "Input & Output High/Low Voltage cut-off, MCB/MCCB short-circuit & electronic overload cut-off",
      ],
      [
        "Bypass Feature (Manual & Auto)",
        "Automatic bypass on over-current to protect IGBT controller (emergency manual bypass optional)",
      ],
      ["Surge Protection Device (SPD)", "Built-in Class-B 25 kA SPD"],
      ["EMI / RFI Filter Feature", "Optional EMI / RFI noise filter"],
      ["Ambient Operating Temperature", "0°C to 50°C"],
      [
        "Installation & Support",
        "Site survey, kVA sizing, installation & AMC support by Powerforce",
      ],
    ],
  },
];

export const Route = createFileRoute("/products/static-stabilizer/")({
  head: () => ({
    meta: [
      { title: "Static Voltage Stabilizers | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "IGBT-based 1-phase and 3-phase static voltage stabilizers offering fast millisecond regulation for CNC, medical, and lab loads.",
      },
    ],
  }),
  component: StaticStabilizerPage,
});

function StaticStabilizerPage() {
  return (
    <Page
      title="Static Voltage Stabilizers"
      sub="Solid-state IGBT PWM DSP static voltage stabilizers (3–200 kVA) with 20,000 V/sec correction speed and zero moving parts."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {staticStabilizerProducts.map((item) => {
          const img = staticStabilizerImages[item.slug] ?? "/products/servo-stabilizers.jpg";
          return (
            <Link
              key={item.slug}
              to="/products/static-stabilizer/$slug"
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
