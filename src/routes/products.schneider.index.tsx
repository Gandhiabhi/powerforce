import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ProductVariantCard } from "../components/product-detail";
import { Page, card } from "../components/site";

export const apcImages: Record<string, string> = {
  "easy-ups-3s": "/schneider/easy-ups-3s.png",
  e3sups10k3i: "/schneider/e3sups10k3i.jpg",
  e3sups15k3i: "/schneider/e3sups15k3i.jpg",
  e3sups20k3i: "/schneider/e3sups20k3i.jpg",
  e3sups30k3i: "/schneider/e3sups30k3i.jpg",
  gvsups150khs: "/schneider/gvsups150khs.png",
  "galaxy-vs": "/schneider/gvsups150khs.png",
  "srv1kuxi-in": "/schneider/srv1kuxi-in.png",
  "galaxy-vl": "/schneider/galaxy-vl.png",
  gvl0k500ds: "/schneider/gvl0k500ds.png",
  gvl200k500ds: "/schneider/gvl200k500ds.png",
  gvl300k500ds: "/schneider/gvl300k500ds.png",
  gvl400k500ds: "/schneider/gvl400k500ds.png",
  gvl500kds: "/schneider/gvl500kds.png",
  "galaxy-vm": "/schneider/galaxy-vm.png",
  gvmsb160khs: "/schneider/gvmsb160khs.png",
  gvmsb200khs: "/schneider/gvmsb200khs.png",
  gvmpb200khs: "/schneider/gvmpb200khs.jpg",
};

export interface ApcVariant extends ProductVariantCard {
  slug: string;
  partNumber: string;
  about: string;
  features: string[];
  specs: Array<[string, string]>;
}

export interface ApcProduct {
  slug: string;
  name: string;
  capacity: string;
  phase: string;
  topology: string;
  summary: string;
  about: string;
  whoShouldChoose: string;
  features: string[];
  highlights: string[];
  variants?: ApcVariant[];
  specs: Array<[string, string]>;
}

export const apcProducts: ApcProduct[] = [
  {
    slug: "easy-ups-3s",
    name: "Easy UPS 3S",
    capacity: "10 – 30 kVA (3:1)",
    phase: "3-Phase In / 1-Phase Out (400 V)",
    topology: "Double Conversion Online",
    summary:
      "High-efficiency 3-phase UPS (10, 15, 20 & 30 kVA, 400 V 3:1) for external batteries with dust filter, conformal-coated boards, and robust electrical design.",
    about:
      "Schneider Electric Easy UPS 3S delivers high-efficiency 3-phase power protection with competitive specifications and robust electrical design, making business continuity easy in data centers and electrical rooms. Exceptionally easy to install, operate, maintain, and service, every unit includes a replaceable dust filter and conformance-coated boards for harsh environments and is supplied without internal batteries for flexible external battery sizing.",
    whoShouldChoose:
      "Ideal for small and medium businesses, server rooms, edge data centers, and commercial or industrial electrical rooms requiring 10 kVA to 30 kVA 3:1 double-conversion online UPS protection with customizable external battery runtime.",
    features: [
      "True double-conversion online topology with unity output power factor (kVA = kW)",
      "Up to 96% efficiency in double-conversion mode and up to 99% in energy-saving ECO mode",
      "Parallel capability for up to 4 UPS units for capacity expansion or N+1 redundancy",
      "Wide input voltage window (304–477 V) at 45–65 Hz and 0.99 input power factor (Cos phi)",
      "Output harmonic distortion < 3% and 3:1 crest factor",
      "Overload capacity: 10 minutes at 125% and 60 seconds at 150%",
      "Includes dust filter and conformance-coated boards for harsh environments",
      "USB compatible with optional Network Management Card 3",
      "Supplied for external lead-acid battery systems (custom runtime sizing)",
    ],
    highlights: [
      "Available in 10 kVA, 15 kVA, 20 kVA, and 30 kVA (400 V 3:1) models",
      "Compact 25 cm width footprint (White RAL 9003, IP20)",
      "CE, EAC & RCM certified with 12-month contractual warranty",
      "Supplied, sized, installed & supported across Gujarat by Powerforce",
    ],
    variants: [
      {
        slug: "e3sups10k3i",
        partNumber: "E3SUPS10K3I",
        name: "Easy UPS 3S 10 kVA 400 V 3:1",
        capacity: "10 kVA / 10 kW",
        image: "/schneider/e3sups10k3i.jpg",
        summary:
          "E3SUPS10K3I — 10 kVA / 10 kW 400 V 3:1 Double Conversion Online UPS for external batteries (18 A max input, 53×25×70 cm, 36 kg).",
        about:
          "The Schneider Electric Easy UPS 3S 10 kVA 400 V 3:1 (E3SUPS10K3I) is a high-efficiency 3-phase-in, 1-phase-out online UPS ideal for small and medium businesses. Includes a dust filter and conformance-coated boards for harsh environments and supports customizable external lead-acid batteries.",
        features: [
          "Rated Power: 10 kVA / 10 kW (Double Conversion Online)",
          "Main Input Voltage: 400 V AC 3 phases (380 V / 415 V), 18 A max input current",
          "Input Harmonic Distortion: < 4% for full load; Cos phi 0.99",
          "Output Voltage: 230 V AC (220 V / 240 V), 50/60 Hz sync to mains",
          "Overload Operation: 10 minutes at 125% and 60 seconds at 150%",
          "Compact dimensions: 53 × 25 × 70 cm (H×W×D), Weight: 36 kg",
        ],
        specs: [
          ["Part Number", "E3SUPS10K3I"],
          ["Product Range", "Easy UPS 3S"],
          ["Rated Power", "10 kVA / 10 kW"],
          ["UPS Topology", "Double conversion online (with ECO mode)"],
          ["Efficiency", "Up to 96% (Double Conversion) / up to 99% (ECO mode)"],
          ["Parallel Capability", "Up to 4 units for capacity or N+1 redundancy"],
          ["Main Input Voltage", "400 V AC 3 phases (380 V / 415 V)"],
          ["Input Window & Frequency", "304…477 V | 45…65 Hz"],
          ["Maximum Input Current", "18 A"],
          ["Input THD / Cos phi", "< 4% (full load) / 0.99"],
          ["Output Voltage", "230 V AC (220 V / 240 V), 50/60 Hz sync to mains"],
          ["Output THD & Crest Factor", "< 3% | 3 : 1"],
          ["Output Overload Operation", "10 min at 125% / 60 s at 150%"],
          ["Max Short-Circuit Current", "10 kA"],
          ["Battery Type", "Lead-acid external (0 included battery modules)"],
          ["Connectivity", "USB compatible; Optional Network Management Card 3"],
          ["Dimensions (H × W × D) & Weight", "53 × 25 × 70 cm | 36 kg"],
          ["Enclosure & Color", "IP20 | White (RAL 9003)"],
          ["Operating Temp / Acoustic / Heat", "0…40 °C | 60 dBA | 516 W"],
          ["Certifications & Warranty", "CE, EAC, RCM | 12 months"],
        ],
      },
      {
        slug: "e3sups15k3i",
        partNumber: "E3SUPS15K3I",
        name: "Easy UPS 3S 15 kVA 400 V 3:1",
        capacity: "15 kVA / 15 kW",
        image: "/schneider/e3sups15k3i.jpg",
        summary:
          "E3SUPS15K3I — 15 kVA / 15 kW 400 V 3:1 Double Conversion Online UPS for external batteries (28 A max input, 53×25×70 cm, 36 kg).",
        about:
          "The Schneider Electric Easy UPS 3S 15 kVA 400 V 3:1 (E3SUPS15K3I) delivers 15 kW of double-conversion online protection for small and medium businesses. Features dust filter, conformance-coated boards, and external battery support.",
        features: [
          "Rated Power: 15 kVA / 15 kW (Double Conversion Online)",
          "Main Input Voltage: 400 V AC 3 phases (380 V / 415 V), 28 A max input current",
          "Input Harmonic Distortion: < 5% for full load; Cos phi 0.99",
          "Output Voltage: 230 V AC (220 V / 240 V), 50/60 Hz sync to mains",
          "Overload Operation: 10 minutes at 125% and 60 seconds at 150%",
          "Compact dimensions: 53 × 25 × 70 cm (H×W×D), Weight: 36 kg",
        ],
        specs: [
          ["Part Number", "E3SUPS15K3I"],
          ["Product Range", "Easy UPS 3S"],
          ["Rated Power", "15 kVA / 15 kW"],
          ["UPS Topology", "Double conversion online (with ECO mode)"],
          ["Efficiency", "Up to 96% (Double Conversion) / up to 99% (ECO mode)"],
          ["Parallel Capability", "Up to 4 units for capacity or N+1 redundancy"],
          ["Main Input Voltage", "400 V AC 3 phases (380 V / 415 V)"],
          ["Input Window & Frequency", "304…477 V | 45…65 Hz"],
          ["Maximum Input Current", "28 A"],
          ["Input THD / Cos phi", "< 5% (full load) / 0.99"],
          ["Output Voltage", "230 V AC (220 V / 240 V), 50/60 Hz sync to mains"],
          ["Output THD & Crest Factor", "< 3% | 3 : 1"],
          ["Output Overload Operation", "10 min at 125% / 60 s at 150%"],
          ["Max Short-Circuit Current", "10 kA"],
          ["Battery Type", "External battery system (0 included battery modules)"],
          ["Connectivity", "USB compatible; Optional Network Management Card 3"],
          ["Dimensions (H × W × D) & Weight", "53 × 25 × 70 cm | 36 kg"],
          ["Enclosure & Color", "IP20 | White (RAL 9003)"],
          ["Operating Temp / Acoustic / Heat", "0…40 °C | 60 dBA | 516 W"],
          ["Certifications & Warranty", "CE, EAC, RCM | 12 months"],
        ],
      },
      {
        slug: "e3sups20k3i",
        partNumber: "E3SUPS20K3I",
        name: "Easy UPS 3S 20 kVA 400 V 3:1",
        capacity: "20 kVA / 20 kW",
        image: "/schneider/e3sups20k3i.jpg",
        summary:
          "E3SUPS20K3I — 20 kVA / 20 kW 400 V 3:1 Double Conversion Online UPS for external batteries (37 A max input, 77×25×80 cm, 58 kg).",
        about:
          "The Schneider Electric Easy UPS 3S 20 kVA 400 V 3:1 (E3SUPS20K3I) provides 20 kW of robust 3-phase online power protection for data centers and electrical rooms, with dust filter, conformance-coated boards, and external battery flexibility.",
        features: [
          "Rated Power: 20 kVA / 20 kW (Double Conversion Online)",
          "Main Input Voltage: 400 V AC 3 phases (380 V / 415 V), 37 A max input current",
          "Cos phi 0.99; Input window 304–477 V at 45–65 Hz",
          "Output Voltage: 230 V AC (220 V / 240 V), 50/60 Hz sync to mains",
          "Overload Operation: 10 minutes at 125% and 60 seconds at 150%",
          "Dimensions: 77 × 25 × 80 cm (H×W×D), Weight: 58 kg",
        ],
        specs: [
          ["Part Number", "E3SUPS20K3I"],
          ["Product Range", "Easy UPS 3S"],
          ["Rated Power", "20 kVA / 20 kW"],
          ["UPS Topology", "Double conversion online (with ECO mode)"],
          ["Efficiency", "Up to 96% (Double Conversion) / up to 99% (ECO mode)"],
          ["Parallel Capability", "Up to 4 units for capacity or N+1 redundancy"],
          ["Main Input Voltage", "400 V AC 3 phases (380 V / 415 V)"],
          ["Input Window & Frequency", "304…477 V | 45…65 Hz"],
          ["Maximum Input Current", "37 A"],
          ["Cos phi", "0.99"],
          ["Output Voltage", "230 V AC (220 V / 240 V), 50/60 Hz sync to mains"],
          ["Output THD & Crest Factor", "< 3% | 3 : 1"],
          ["Output Overload Operation", "10 min at 125% / 60 s at 150%"],
          ["Max Short-Circuit Current", "10 kA"],
          ["Battery Type", "External battery system (0 included battery modules)"],
          ["Connectivity", "USB compatible; Optional Network Management Card 3"],
          ["Dimensions (H × W × D) & Weight", "77 × 25 × 80 cm | 58 kg"],
          ["Enclosure & Color", "IP20 | White (RAL 9003)"],
          ["Operating Temp / Acoustic / Heat", "0…40 °C | 60 dBA | 870 W"],
          ["Certifications & Warranty", "CE, EAC, RCM | 12 months"],
        ],
      },
      {
        slug: "e3sups30k3i",
        partNumber: "E3SUPS30K3I",
        name: "Easy UPS 3S 30 kVA 400 V 3:1",
        capacity: "30 kVA / 30 kW",
        image: "/schneider/e3sups30k3i.jpg",
        summary:
          "E3SUPS30K3I — 30 kVA / 30 kW 400 V 3:1 Double Conversion Online UPS for external batteries (55 A max input, 77×25×80 cm, 60 kg).",
        about:
          "The Schneider Electric Easy UPS 3S 30 kVA 400 V 3:1 (E3SUPS30K3I) delivers 30 kW of high-efficiency double-conversion online backup for small and medium businesses, data centers, and electrical rooms, complete with switch-and-fuse input protection, dust filter, and conformance-coated boards.",
        features: [
          "Rated Power: 30 kVA / 30 kW (Double Conversion Online)",
          "Main Input Voltage: 400 V AC 3 phases (380 V / 415 V), 55 A max input current",
          "Input Protection: Switch and fuse; Cos phi 0.99",
          "Output Voltage: 230 V AC (220 V / 240 V), 50/60 Hz sync to mains",
          "Overload Operation: 10 minutes at 125% and 60 seconds at 150%",
          "Dimensions: 77 × 25 × 80 cm (H×W×D), Weight: 60 kg",
        ],
        specs: [
          ["Part Number", "E3SUPS30K3I"],
          ["Product Range", "Easy UPS 3S"],
          ["Rated Power", "30 kVA / 30 kW"],
          ["UPS Topology", "Double conversion online (with ECO mode)"],
          ["Efficiency", "Up to 96% (Double Conversion) / up to 99% (ECO mode)"],
          ["Parallel Capability", "Up to 4 units for capacity or N+1 redundancy"],
          ["Main Input Voltage", "400 V AC 3 phases (380 V / 415 V)"],
          ["Input Window & Frequency", "304…477 V | 45…65 Hz"],
          ["Maximum Input Current", "55 A"],
          ["Input Protection & Cos phi", "Switch and fuse | 0.99"],
          ["Output Voltage", "230 V AC (220 V / 240 V), 50/60 Hz sync to mains"],
          ["Output THD & Crest Factor", "< 3% | 3 : 1"],
          ["Output Overload Operation", "10 min at 125% / 60 s at 150%"],
          ["Max Short-Circuit Current", "10 kA"],
          ["Battery Type", "Lead-acid external (0 included battery modules)"],
          ["Connectivity", "USB compatible; Optional Network Management Card 3"],
          ["Dimensions (H × W × D) & Weight", "77 × 25 × 80 cm | 60 kg"],
          ["Enclosure & Color", "IP20 | White (RAL 9003)"],
          ["Operating Temp / Acoustic / Heat", "0…40 °C | 63 dBA | 1410 W"],
          ["Certifications & Warranty", "CE, EAC, RCM | 12 months"],
        ],
      },
    ],
    specs: [
      ["Product Range", "Schneider Electric Easy UPS 3S"],
      ["Available Ratings", "10 kVA, 15 kVA, 20 kVA, 30 kVA (kVA = kW)"],
      ["Phase Configuration", "3:1 (400 V AC 3-Phase In / 230 V AC Out)"],
      ["UPS Topology", "Double conversion online (with ECO mode)"],
      ["Efficiency", "Up to 96% (Double Conversion) / up to 99% (ECO mode)"],
      ["Parallel Capability", "Up to 4 units for capacity or N+1 redundancy"],
      ["Input Voltage Window", "304…477 V (380 / 400 / 415 V AC)"],
      ["Input Frequency & Cos phi", "45…65 Hz | 0.99"],
      ["Output THD & Crest Factor", "< 3% | 3 : 1"],
      ["Overload Capacity", "10 minutes at 125% and 60 seconds at 150%"],
      ["Battery Type", "Lead-acid external (customizable runtime)"],
      ["Enclosure & Protection", "IP20 | White (RAL 9003) | Dust filter & conformal-coated boards"],
      ["Certifications & Warranty", "CE, EAC, RCM | 12 months"],
    ],
  },
  {
    slug: "galaxy-vs",
    name: "Galaxy VS",
    capacity: "10 – 150 kW / kVA",
    phase: "3-Phase In / 3-Phase Out (400 V / 208 V)",
    topology: "Double Conversion Online (eConversion)",
    summary:
      "Highly efficient, easy-to-deploy 10–150 kW 3-phase UPS with up to 99% eConversion efficiency, internal smart modular batteries or external VRLA/Li-Ion, and 5x8 Start-up.",
    about:
      "Schneider Electric Galaxy VS is a highly efficient, compact, modular 3-phase UPS engineered for edge, small, and medium data centers as well as critical commercial and industrial infrastructure. Delivering up to 97% efficiency in normal double-conversion mode and up to 99% efficiency in patented eConversion mode, Galaxy VS is EcoStruxure Ready with an embedded Network Management Card 4, touch screen LCD, 65 kA short-time withstand current, and options for internal smart modular 7 Ah / 9 Ah battery strings or external VRLA / Lithium-Ion battery banks.",
    whoShouldChoose:
      "Ideal for edge, small, and medium data centers, industrial plants, healthcare facilities, and commercial infrastructure needing 10 kW to 150 kW 3-phase online UPS protection with internal modular or external battery flexibility.",
    features: [
      "10 kW to 150 kW / kVA 3-phase models with up to 97% double-conversion & 99% eConversion efficiency",
      "Input PF 0.99, Input THD < 3% at full load, and 65 kA maximum short-time withstand current (Icw)",
      "Output THD < 1% linear / < 3% non-linear (400 V models); ±1% voltage tolerance after 50 ms",
      "Available with internal 7 Ah / 9 Ah smart modular battery strings or external VRLA / Li-Ion banks",
      "Touch screen LCD interface, embedded Network Management Card 4 & EcoStruxure IT Ready",
      "Includes dust filter, built-in static bypass, and 5x8 start-up service (marine certified options)",
    ],
    highlights: [
      "16 configurations from 10 kW to 150 kW (400 V & 208 V, N+1 & marine options)",
      "Up to 99% efficiency in patented eConversion mode",
      "65 kA Icw & 10 min @ 125% / 60 s @ 150% overload operation",
      "Supplied, sized, installed & supported across Gujarat by Powerforce",
    ],
    variants: [
      {
        slug: "gvsups10kb2hs",
        partNumber: "GVSUPS10KB2HS",
        name: "Galaxy VS UPS 10 kW 400 V (1 Int. 7Ah String)",
        capacity: "10 kW / 10 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS10KB2HS — 10 kW 400 V 3-phase UPS with 1 internal 7 Ah smart modular battery string (exp. to 2), 18 A max input & 245 kg.",
        about:
          "Schneider Electric Galaxy VS 10 kW 400 V (GVSUPS10KB2HS) includes 1 internal 7 Ah smart modular VRLA battery string expandable to 2 strings, 18 A max input current, 27 A max discharge, 55 dBA acoustic level, and 5x8 start-up service.",
        features: [
          "Rated Power: 10 kW / 10 kVA (400 V 3-phase, 18 A max input, 65 kA Icw)",
          "Battery: 1 internal 7 Ah smart modular VRLA string (expandable to 2), 27 A max discharge",
          "Dimensions: 148.5 × 33.3 × 84.7 cm (H×W×D), Weight: 245 kg, 55 dBA, 1,240 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS10KB2HS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "10 kW / 10 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "18 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          [
            "Battery System",
            "Internal modular 7 Ah VRLA (1 string, exp. to 2) | 480 V (384 V EOD)",
          ],
          ["Max Discharge Current", "27 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 33.3 × 84.7 cm | 245 kg (net)"],
          ["Acoustic & Heat Dissipation", "55 dBA | 1,240 Btu/h | IP20 White"],
          ["Certifications & Warranty", "UL 1778 5th, EN/IEC 62040-1/2/3 | 12 months"],
        ],
      },
      {
        slug: "gvsups15kb2hs",
        partNumber: "GVSUPS15KB2HS",
        name: "Galaxy VS UPS 15 kW 400 V (1 Int. 7Ah String)",
        capacity: "15 kW / 15 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS15KB2HS — 15 kW 400 V 3-phase UPS with 1 internal 7 Ah smart modular battery string (exp. to 2), 27 A max input & 245 kg.",
        about:
          "Schneider Electric Galaxy VS 15 kW 400 V (GVSUPS15KB2HS) includes 1 internal 7 Ah smart modular VRLA battery string expandable to 2 strings, 27 A max input current, 41 A max discharge, and 5x8 start-up service.",
        features: [
          "Rated Power: 15 kW / 15 kVA (400 V 3-phase, 27 A max input, 65 kA Icw)",
          "Battery: 1 internal 7 Ah smart modular VRLA string (expandable to 2), 41 A max discharge",
          "Dimensions: 148.5 × 33.3 × 84.7 cm (H×W×D), Weight: 245 kg, 65 dBA, 1,761 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS15KB2HS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "15 kW / 15 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "27 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          [
            "Battery System",
            "Internal modular 7 Ah VRLA (1 string, exp. to 2) | 480 V (384 V EOD)",
          ],
          ["Max Discharge Current", "41 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 33.3 × 84.7 cm | 245 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 1,761 Btu/h | IP20 White"],
          ["Certifications & Warranty", "UL 1778 5th, EN/IEC 62040-1/2/3 | 12 months"],
        ],
      },
      {
        slug: "gvsups20kb2hs",
        partNumber: "GVSUPS20KB2HS",
        name: "Galaxy VS UPS 20 kW 400 V (1 Int. 7Ah String)",
        capacity: "20 kW / 20 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS20KB2HS — 20 kW 400 V 3-phase UPS with 1 internal 7 Ah smart modular battery string (exp. to 2), 36 A max input & 245 kg.",
        about:
          "Schneider Electric Galaxy VS 20 kW 400 V (GVSUPS20KB2HS) includes 1 internal 7 Ah smart modular VRLA battery string expandable to 2 strings, 36 A max input current, 54 A max discharge, and 5x8 start-up service.",
        features: [
          "Rated Power: 20 kW / 20 kVA (400 V 3-phase, 36 A max input, 65 kA Icw)",
          "Battery: 1 internal 7 Ah smart modular VRLA string (expandable to 2), 54 A max discharge",
          "Dimensions: 148.5 × 33.3 × 84.7 cm (H×W×D), Weight: 245 kg, 65 dBA, 2,454 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS20KB2HS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "20 kW / 20 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "36 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          [
            "Battery System",
            "Internal modular 7 Ah VRLA (1 string, exp. to 2) | 480 V (384 V EOD)",
          ],
          ["Max Discharge Current", "54 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 33.3 × 84.7 cm | 245 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 2,454 Btu/h | IP20 White"],
          ["Certifications & Warranty", "UL 1778 5th, EN/IEC 62040-1/2/3 | 12 months"],
        ],
      },
      {
        slug: "gvsups20k0b4hs",
        partNumber: "GVSUPS20K0B4HS",
        name: "Galaxy VS UPS 20 kW 400 V (Up to 4 Int. 9Ah Strings)",
        capacity: "20 kW / 20 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS20K0B4HS — 20 kW 400 V 3-phase UPS frame for up to 4 internal 9 Ah smart modular battery strings (no batteries), 36 A max input & 200 kg.",
        about:
          "Schneider Electric Galaxy VS 20 kW 400 V (GVSUPS20K0B4HS) supports up to 4 internal 9 Ah smart modular VRLA battery strings (supplied without batteries for custom runtime), with 36 A max input, 54 A max discharge, and 55 dBA operation.",
        features: [
          "Rated Power: 20 kW / 20 kVA (400 V 3-phase, 36 A max input, 65 kA Icw)",
          "Battery: Supports up to 4 internal 9 Ah smart modular strings (sold separately), 54 A max discharge",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Weight: 200 kg, 55 dBA, 2,431 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS20K0B4HS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "20 kW / 20 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "36 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          [
            "Battery System",
            "Up to 4 internal 9 Ah VRLA strings (sold separately) | 480 V (384 V EOD)",
          ],
          ["Max Discharge Current", "54 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 200 kg (net)"],
          ["Acoustic & Heat Dissipation", "55 dBA | 2,431 Btu/h | IP20 White"],
          ["Certifications & Warranty", "IEC 62040-1-1, IEC 62040-2, OSHPD | 12 months"],
        ],
      },
      {
        slug: "gvsups20k0b4fs",
        partNumber: "GVSUPS20K0B4FS",
        name: "Galaxy VS UPS 20 kW 208 V (Up to 4 Int. 9Ah Strings)",
        capacity: "20 kW / 20 kVA (208 V)",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS20K0B4FS — 20 kW 208 V 3-phase UPS frame for up to 4 internal 9 Ah smart modular battery strings (no batteries), 72 A max input & 200 kg.",
        about:
          "Schneider Electric Galaxy VS 20 kW 208 V (GVSUPS20K0B4FS) supports 208 V AC 3-phase (200 / 220 V) and up to 4 internal 9 Ah smart modular VRLA battery strings (supplied without batteries), with 72 A max input and 54 A max discharge.",
        features: [
          "Rated Power: 20 kW / 20 kVA (208 V 3-phase, 200 / 220 V, 72 A max input, 65 kA Icw)",
          "Battery: Supports up to 4 internal 9 Ah smart modular strings (sold separately), 54 A max discharge",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Weight: 200 kg, 61 dBA, 4,356 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS20K0B4FS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "20 kW / 20 kVA"],
          ["Main Input & Output Voltage", "208 V AC 3 phases (200 / 220 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "72 A | 65 kA"],
          ["Input Window & Cos phi", "177…239 V | 0.99 (THD < 3%)"],
          [
            "Battery System",
            "Up to 4 internal 9 Ah VRLA strings (sold separately) | 480 V (384 V EOD)",
          ],
          ["Max Discharge Current", "54 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 200 kg (net)"],
          ["Acoustic & Heat Dissipation", "61 dBA | 4,356 Btu/h | IP20 White"],
          ["Certifications & Warranty", "UL 1778 5th, FCC Class A, IEC 62040-1-1/2/3 | 12 months"],
        ],
      },
      {
        slug: "gvsups20khs",
        partNumber: "GVSUPS20KHS",
        name: "Galaxy VS UPS 20 kW 400 V (External Batteries)",
        capacity: "20 kW / 20 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS20KHS — 20 kW 400 V 3-phase UPS for external VRLA or Li-Ion batteries, 37 A max input, 68 A max discharge & 206 kg.",
        about:
          "Schneider Electric Galaxy VS 20 kW 400 V (GVSUPS20KHS) is designed for external VRLA or Lithium-Ion batteries (384–576 V DC, 307 V EOD), offering up to 99% eConversion efficiency, 37 A max input, and IP21 protection.",
        features: [
          "Rated Power: 20 kW / 20 kVA (400 V 3-phase, 37 A max input, 32 A max bypass, 65 kA Icw)",
          "External Battery: Li-Ion or VRLA (384–576 V DC, 307 V DC EOD, 68 A max discharge)",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Weight: 206 kg, IP21, 2,187.8 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS20KHS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "20 kW / 20 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input & Bypass Current", "37 A input | 32 A max bypass | 65 kA Icw"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          ["Battery System", "External Li-Ion or VRLA | 384…576 V DC (307 V EOD)"],
          ["Max Discharge Current", "68 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 206 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 2,187.8 Btu/h | IP21 White"],
          ["Certifications & Warranty", "UL 1778 5th, EN/IEC 62040-1/2/3 | 12 months"],
        ],
      },
      {
        slug: "gvsups40k0b4hs",
        partNumber: "GVSUPS40K0B4HS",
        name: "Galaxy VS UPS 40 kW 400 V (Up to 4 Int. 9Ah Strings)",
        capacity: "40 kW / 40 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS40K0B4HS — 40 kW 400 V 3-phase UPS frame for up to 4 internal 9 Ah smart modular battery strings (no batteries), 72 A max input & 200 kg.",
        about:
          "Schneider Electric Galaxy VS 40 kW 400 V (GVSUPS40K0B4HS) supports up to 4 internal 9 Ah smart modular VRLA battery strings (supplied without batteries), with 72 A max input current, 109 A max discharge, and 61 dBA operation.",
        features: [
          "Rated Power: 40 kW / 40 kVA (400 V 3-phase, 72 A max input, 65 kA Icw)",
          "Battery: Supports up to 4 internal 9 Ah smart modular strings (sold separately), 109 A max discharge",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Weight: 200 kg, 61 dBA, 4,658 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS40K0B4HS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "40 kW / 40 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "72 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          [
            "Battery System",
            "Up to 4 internal 9 Ah VRLA strings (sold separately) | 480 V (384 V EOD)",
          ],
          ["Max Discharge Current", "109 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 200 kg (net)"],
          ["Acoustic & Heat Dissipation", "61 dBA | 4,658 Btu/h | IP20 White"],
          ["Certifications & Warranty", "IEC 62040-1-1, IEC 62040-2, OSHPD | 12 months"],
        ],
      },
      {
        slug: "gvsups80khs",
        partNumber: "GVSUPS80KHS",
        name: "Galaxy VS UPS 80 kW 400 V (External Batteries)",
        capacity: "80 kW / 80 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS80KHS — 80 kW 400 V 3-phase UPS for external VRLA or Li-Ion batteries, 148 A max input, 217 A max discharge & 250 kg.",
        about:
          "Schneider Electric Galaxy VS 80 kW 400 V (GVSUPS80KHS) is designed for external VRLA or Lithium-Ion battery systems (384–576 V DC, 307 V EOD), featuring up to 99% eConversion efficiency, 148 A max input, and IP21 protection.",
        features: [
          "Rated Power: 80 kW / 80 kVA (400 V 3-phase, 148 A max input, 129 A max bypass, 65 kA Icw)",
          "External Battery: Li-Ion or VRLA (384–576 V DC, 307 V DC EOD, 217 A max discharge)",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Weight: 250 kg, IP21, 7,449 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS80KHS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "80 kW / 80 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input & Bypass Current", "148 A input | 129 A max bypass | 65 kA Icw"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          ["Battery System", "External Li-Ion or VRLA | 384…576 V DC (307 V EOD)"],
          ["Max Discharge Current", "217 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 250 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 7,449 Btu/h | IP21 White"],
          ["Certifications & Warranty", "UL 1778 5th, EN/IEC 62040-1/2/3 | 12 months"],
        ],
      },
      {
        slug: "gvsups100k0b5hs",
        partNumber: "GVSUPS100K0B5HS",
        name: "Galaxy VS UPS 100 kW 400 V (Up to 5 Int. 9Ah Strings)",
        capacity: "100 kW / 100 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS100K0B5HS — 100 kW 400 V 3-phase UPS frame for up to 5 internal 9 Ah smart modular battery strings (no batteries), 180 A max input & 250 kg.",
        about:
          "Schneider Electric Galaxy VS 100 kW 400 V (GVSUPS100K0B5HS) supports up to 5 internal 9 Ah smart modular VRLA battery strings (supplied without batteries), with 180 A max input current, 271 A max discharge, and 197 × 55 × 84.7 cm chassis.",
        features: [
          "Rated Power: 100 kW / 100 kVA (400 V 3-phase, 180 A max input, 65 kA Icw)",
          "Battery: Supports up to 5 internal 9 Ah smart modular strings (sold separately), 271 A max discharge",
          "Dimensions: 197 × 55 × 84.7 cm (H×W×D), Weight: 250 kg, 65 dBA, 12,377 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS100K0B5HS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "100 kW / 100 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "180 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          [
            "Battery System",
            "Up to 5 internal 9 Ah VRLA strings (sold separately) | 480 V (384 V EOD)",
          ],
          ["Max Discharge Current", "271 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "197 × 55 × 84.7 cm | 250 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 12,377 Btu/h | IP20 White"],
          ["Certifications & Warranty", "IEC 62040-1-1, IEC 62040-2, OSHPD | 12 months"],
        ],
      },
      {
        slug: "gvsups100kb5hs",
        partNumber: "GVSUPS100KB5HS",
        name: "Galaxy VS UPS 100 kW 400 V (3 Int. 9Ah Strings)",
        capacity: "100 kW / 100 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS100KB5HS — 100 kW 400 V 3-phase UPS with 3 internal 9 Ah smart modular battery strings (exp. to 5), 180 A max input & 680 kg.",
        about:
          "Schneider Electric Galaxy VS 100 kW 400 V (GVSUPS100KB5HS) includes 3 internal 9 Ah smart modular VRLA battery strings expandable to 5 strings, 180 A max input, 271 A max discharge, and 5x8 start-up service.",
        features: [
          "Rated Power: 100 kW / 100 kVA (400 V 3-phase, 180 A max input, 65 kA Icw)",
          "Battery: 3 internal 9 Ah smart modular VRLA strings (expandable to 5), 271 A max discharge",
          "Dimensions: 197 × 55 × 84.7 cm (H×W×D), Weight: 680 kg, 65 dBA, 12,377 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS100KB5HS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "100 kW / 100 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "180 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          [
            "Battery System",
            "Internal modular 9 Ah VRLA (3 strings, exp. to 5) | 480 V (384 V EOD)",
          ],
          ["Max Discharge Current", "271 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "197 × 55 × 84.7 cm | 680 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 12,377 Btu/h | IP20 White"],
          ["Certifications & Warranty", "IEC 62040-1-1, IEC 62040-2, OSHPD | 12 months"],
        ],
      },
      {
        slug: "gvsups100khs",
        partNumber: "GVSUPS100KHS",
        name: "Galaxy VS UPS 100 kW 400 V (External Batteries)",
        capacity: "100 kW / 100 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS100KHS — 100 kW 400 V 3-phase UPS for external VRLA or Li-Ion batteries, 182 A max input, 271 A max discharge & 250 kg.",
        about:
          "Schneider Electric Galaxy VS 100 kW 400 V (GVSUPS100KHS) is engineered for external VRLA or Lithium-Ion batteries (480–576 V DC, 384 V EOD), with up to 99% eConversion efficiency, 182 A max input, and IP21 protection.",
        features: [
          "Rated Power: 100 kW / 100 kVA (400 V 3-phase, 182 A max input, 161 A max bypass, 65 kA Icw)",
          "External Battery: Li-Ion or VRLA (480–576 V DC, 384 V DC EOD, 271 A max discharge)",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Weight: 250 kg, IP21, 9,499.4 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS100KHS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "100 kW / 100 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input & Bypass Current", "182 A input | 161 A max bypass | 65 kA Icw"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          ["Battery System", "External Li-Ion or VRLA | 480…576 V DC (384 V EOD)"],
          ["Max Discharge Current", "271 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 250 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 9,499.4 Btu/h | IP21 White"],
          ["Certifications & Warranty", "UL 1778 5th, EN/IEC 62040-1/2/3 | 12 months"],
        ],
      },
      {
        slug: "gvsups100kmhs",
        partNumber: "GVSUPS100KMHS",
        name: "Galaxy VS UPS 100 kW 400 V (Marine Certified)",
        capacity: "100 kW / 100 kVA (Marine)",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS100KMHS — 100 kW 400 V 3-phase marine-certified UPS with halogen-free cables for external batteries, 180 A max input & 250 kg.",
        about:
          "Schneider Electric Galaxy VS 100 kW 400 V Marine (GVSUPS100KMHS) includes halogen-free cables and marine certification for external VRLA or Li-Ion batteries, with 180 A max input, 271 A max discharge, and IP21 enclosure.",
        features: [
          "Rated Power: 100 kW / 100 kVA (400 V 3-phase, Marine certified, halogen-free cables)",
          "External Battery: Li-Ion or VRLA (480–576 V DC, 384 V DC EOD, 271 A max discharge)",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Weight: 250 kg, IP21, 68 dBA, 11,373 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS100KMHS"],
          ["Product Range", "Galaxy VS (Marine / Halogen-Free)"],
          ["Rated Power", "100 kW / 100 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "180 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          ["Battery System", "External Li-Ion or VRLA | 480…576 V DC (384 V EOD)"],
          ["Max Discharge Current", "271 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 250 kg (net)"],
          ["Acoustic & Heat Dissipation", "68 dBA | 11,373 Btu/h | IP21 White"],
          ["Certifications & Warranty", "UL 1778 5th, EN/IEC 62040-1/2, Marine | 12 months"],
        ],
      },
      {
        slug: "gvsups100krhs",
        partNumber: "GVSUPS100KRHS",
        name: "Galaxy VS UPS 100 kW 400 V (N+1 Redundant)",
        capacity: "100 kW / 100 kVA (N+1)",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS100KRHS — 100 kW 400 V 3-phase UPS with additional N+1 power module for external batteries, 180 A max input & 290 kg.",
        about:
          "Schneider Electric Galaxy VS 100 kW 400 V N+1 (GVSUPS100KRHS) includes an additional power module for internal N+1 redundancy, supporting external VRLA or Li-Ion batteries (480–576 V DC) with 180 A max input and 271 A max discharge.",
        features: [
          "Rated Power: 100 kW / 100 kVA with additional N+1 power module (Redundant: Yes)",
          "External Battery: Li-Ion or VRLA (480–576 V DC, 384 V DC EOD, 271 A max discharge)",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Weight: 290 kg, IP21, 68 dBA, 11,373 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS100KRHS"],
          ["Product Range", "Galaxy VS (N+1 Redundant)"],
          ["Rated Power & Redundancy", "100 kW / 100 kVA | Redundant: Yes (N+1 module)"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "180 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          ["Battery System", "External Li-Ion or VRLA | 480…576 V DC (384 V EOD)"],
          ["Max Discharge Current", "271 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 290 kg (net)"],
          ["Acoustic & Heat Dissipation", "68 dBA | 11,373 Btu/h | IP21 White"],
          ["Certifications & Warranty", "UL 1778 5th, EN/IEC 62040-1/2 | 12 months"],
        ],
      },
      {
        slug: "gvsups120khs",
        partNumber: "GVSUPS120KHS",
        name: "Galaxy VS UPS 120 kW 400 V (External Batteries)",
        capacity: "120 kW / 120 kVA",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS120KHS — 120 kW 400 V 3-phase UPS for external VRLA or Li-Ion batteries, 216 A max input, 326 A max discharge & 278 kg.",
        about:
          "Schneider Electric Galaxy VS 120 kW 400 V (GVSUPS120KHS) supports external VRLA or Lithium-Ion battery banks (480–576 V DC, 384 V EOD), with 216 A max input, 326 A max discharge, IP21 protection, and 5x8 start-up service.",
        features: [
          "Rated Power: 120 kW / 120 kVA (400 V 3-phase, 216 A max input, 65 kA Icw)",
          "External Battery: Li-Ion or VRLA (480–576 V DC, 384 V DC EOD, 326 A max discharge)",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Weight: 278 kg, IP21, 65 dBA, 12,509 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS120KHS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "120 kW / 120 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "216 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          ["Battery System", "External Li-Ion or VRLA | 480…576 V DC (384 V EOD)"],
          ["Max Discharge Current", "326 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 278 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 12,509 Btu/h | IP21 White"],
          ["Certifications & Warranty", "UL 1778 5th, IEC 62040-1-1/2 | 12 months"],
        ],
      },
      {
        slug: "gvsups120kmhs",
        partNumber: "GVSUPS120KMHS",
        name: "Galaxy VS UPS 120 kW 400 V (Marine Certified)",
        capacity: "120 kW / 120 kVA (Marine)",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVSUPS120KMHS — 120 kW 400 V 3-phase marine-certified UPS with halogen-free cables for external batteries, 216 A max input & 290 kg.",
        about:
          "Schneider Electric Galaxy VS 120 kW 400 V Marine (GVSUPS120KMHS) includes halogen-free cables and marine certification for external VRLA or Li-Ion batteries, with 216 A max input, 326 A max discharge, and IP21 enclosure.",
        features: [
          "Rated Power: 120 kW / 120 kVA (400 V 3-phase, Marine certified, halogen-free cables)",
          "External Battery: Li-Ion or VRLA (480–576 V DC, 384 V DC EOD, 326 A max discharge)",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Weight: 290 kg, IP21, 68 dBA, 12,509 Btu/h",
        ],
        specs: [
          ["Part Number", "GVSUPS120KMHS"],
          ["Product Range", "Galaxy VS (Marine / Halogen-Free)"],
          ["Rated Power", "120 kW / 120 kVA"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
          ["Maximum Input Current & Icw", "216 A | 65 kA"],
          ["Input Window & Cos phi", "340…460 V | 0.99 (THD < 3%)"],
          ["Battery System", "External Li-Ion or VRLA | 480…576 V DC (384 V EOD)"],
          ["Max Discharge Current", "326 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 290 kg (net)"],
          ["Acoustic & Heat Dissipation", "68 dBA | 12,509 Btu/h | IP21 White"],
          ["Certifications & Warranty", "UL 1778 5th, EN/IEC 62040-1/2, Marine | 12 months"],
        ],
      },
      {
        slug: "gvsups150khs",
        partNumber: "GVSUPS150KHS",
        name: "Galaxy VS UPS 150 kW 400 V (External Batteries)",
        capacity: "150 kW / 150 kVA",
        image: "/schneider/gvsups150khs.png",
        summary:
          "GVSUPS150KHS — 150 kW / 150 kVA 400 V 3-phase UPS for external VRLA or Li-Ion batteries with up to 99% eConversion efficiency & 5x8 Start-up.",
        about:
          "The Schneider Electric Galaxy VS UPS 150 kW 400 V (GVSUPS150KHS) is a highly efficient, modular 3-phase power protection system for external VRLA or Lithium-Ion battery banks (480–576 V DC), featuring Live Swap modularity, up to 99% eConversion efficiency, 270 A max input, 407 A max discharge, and 5x8 start-up service.",
        features: [
          "Rated Power: 150 kW / 150 kVA (Double Conversion Online & up to 99% eConversion efficiency)",
          "Nominal Input & Output: 400 V 3-phase (380 / 415 V), 270 A max input, 65 kA Icw",
          "External Battery: Li-Ion or VRLA (480–576 V DC, 384 V EOD, 407 A max discharge)",
          "Dimensions: 148.5 × 52.1 × 84.7 cm (H×W×D), Net Weight: 290 kg",
        ],
        specs: [
          ["Part Number", "GVSUPS150KHS"],
          ["Product Range", "Galaxy VS"],
          ["Rated Power", "150 kW / 150 kVA"],
          ["UPS Topology", "Double conversion online (eConversion up to 99%)"],
          ["Nominal Input Voltage", "400 V AC 3-phase (380 V / 400 V / 415 V), 40–70 Hz"],
          ["Input Window & Max Current", "340 – 460 V | 270 A (Cos phi 0.99, THD < 3%)"],
          ["Short-Circuit Withstand (Icw)", "65 kA"],
          ["Output Voltage & Tolerance", "400 V AC 3-phase (380/415 V) | ±1% after 50 ms"],
          ["Overload Operation", "10 min at 125% / 60 s at 150%"],
          ["Battery System & Max Discharge", "External VRLA or Li-Ion (480–576 V DC) | 407 A"],
          ["Control & Connectivity", "Touch screen LCD | Embedded network management card"],
          ["Dimensions (H × W × D) & Weight", "148.5 × 52.1 × 84.7 cm | 290 kg (net)"],
          [
            "Included Equipment & Service",
            "Dust filter, installation guide & 5x8 Start-up Service",
          ],
        ],
      },
    ],
    specs: [
      ["Product Range", "Schneider Electric Galaxy VS"],
      ["Available Ratings", "10, 15, 20, 40, 80, 100, 120 & 150 kW / kVA"],
      ["UPS Topology", "Double conversion online (up to 97%) / eConversion (up to 99%)"],
      [
        "Main Input & Output Voltage",
        "400 V AC 3-phase (380/415 V) & 208 V (20 kW option), 40–70 Hz",
      ],
      ["Max Short-Time Withstand (Icw)", "65 kA"],
      ["Input PF & THD", "0.99 | < 3% THD at full load"],
      ["Battery Options", "Internal 7 Ah / 9 Ah modular VRLA strings or External VRLA / Li-Ion"],
      ["Control & Connectivity", "Touch screen LCD | Embedded NMC 4 | EcoStruxure Ready"],
      ["Included Equipment & Service", "Dust filter, static bypass & 5x8 Start-up Service"],
    ],
  },
  {
    slug: "srv1kuxi-in",
    name: "Easy UPS On-Line 1000 VA Rackmount 2U 230 V",
    capacity: "1000 VA / 800 W",
    phase: "1-Phase In / 1-Phase Out (230 V)",
    topology: "Double Conversion On-Line",
    summary:
      "SRV1KUXI-IN — 1000 VA / 800 W 2U Rack/Tower convertible Double-Conversion On-Line UPS with 4x India 3-pin 6 A outlets, intelligent card slot & external 24 V DC battery support.",
    about:
      "The Schneider Electric Easy UPS On-Line 1000 VA Rackmount 2U 230 V (SRV1KUXI-IN) is a pure sine wave double-conversion online UPS engineered for unstable power conditions. Designed for external 24 V DC battery banks (supplied without internal batteries or rail kit), it features a 235 W high-power charger, wide 110–280 V half-load / 160–280 V full-load input window, 4x India 3-pin 6 A outlets, multifunction LCD, USB/RS-232 ports, and an intelligent card slot.",
    whoShouldChoose:
      "Ideal for edge servers, network closets, workstations, telecom racks, and small IT rooms needing 1000 VA / 800 W 2U rack/tower online UPS protection with India 6 A outlets and customizable external 24 V DC battery runtime.",
    features: [
      "Rated Power: 1000 VA / 800 W Pure Sine Wave Double-Conversion On-Line",
      "Wide Input Voltage Window: 160–280 V (full load) / 110–280 V (half load), 40–70 Hz auto-sensing",
      "Output Connections: 4x India 3-pin (6 A) outlets; 230 V AC (configurable 220 / 240 V)",
      "External 24 V DC battery system with 235 W high-power charger (no internal battery, w/o rail kit)",
      "2U Rack/Tower convertible chassis with multifunction LCD, USB, RS-232 & Intelligent Card Slot",
      "Compact dimensions: 8.6 × 43.8 × 33.2 cm (H×W×D), Net Weight: 7.2 kg",
    ],
    highlights: [
      "Part Number: SRV1KUXI-IN (4x India outlets, no battery, w/o rail kit)",
      "235 W charger for long-runtime external 24 V DC battery banks",
      "Up to 88% full-load online efficiency (higher in ECO mode) & < 3% THD",
      "Supplied, sized, installed & supported across Gujarat by Powerforce",
    ],
    specs: [
      ["Part Number", "SRV1KUXI-IN"],
      ["Product Range", "Easy UPS On-Line"],
      ["Rated Power", "1000 VA / 800 W"],
      ["UPS Topology", "Double conversion online (Pure Sine Wave)"],
      ["Form Factor", "2U Rackmount / Tower convertible (w/o rail kit)"],
      ["Main Input Voltage", "230 V AC (Configurable 220 V / 240 V)"],
      ["Input Voltage Limits", "160–280 V (full load) | 110–280 V (half load)"],
      ["Input Frequency & Connection", "40–70 Hz (auto-sensing) | IEC 60320 C14 (circuit breaker)"],
      ["Main Output Voltage", "230 V AC (Configurable 220 V / 240 V), 50/60 Hz ±3 Hz sync"],
      ["Output Connections", "4 × India 3-pin (6 A) outlets"],
      ["Output THD & Efficiency", "< 3% max THD | Up to 88% (full load online)"],
      ["Battery System & DC Bus", "External battery system (no internal battery) | 24 V DC"],
      ["Battery Charger Power", "235 W rated"],
      ["Control & Management", "Multifunction LCD, USB, RS-232 & Intelligent Card Slot"],
      ["Dimensions (H × W × D) & Weight", "8.6 × 43.8 × 33.2 cm | 7.2 kg (net)"],
    ],
  },
  {
    slug: "galaxy-vl",
    name: "Galaxy VL",
    capacity: "200 – 500 kW / kVA",
    phase: "3-Phase In / 3-Phase Out (400 / 480 V)",
    topology: "Modular Double Conversion Online (eConversion)",
    summary:
      "Highly efficient, modular, high-density 400/480 V 3-phase UPS scalable up to 500 kW with Live Swap 50 kW power modules and up to 99% eConversion efficiency.",
    about:
      "Schneider Electric Galaxy VL is a compact, high-density, modular 3-phase UPS platform scalable from 200 kW to 500 kW in 50 kW increments, built for medium, large, and edge data centers as well as critical commercial and industrial infrastructure. Featuring Live Swap touch-safe modular power module replacement without downtime, up to 99% efficiency in patented eConversion mode, embedded Network Management Card 4, touchscreen LCD, and 65 kA short-time withstand current.",
    whoShouldChoose:
      "Ideal for medium and large data centers, colocation facilities, industrial plants, and mission-critical infrastructure requiring scalable 200–500 kW 3-phase power protection with N+1 redundancy and Li-Ion, Ni-Cd, or VRLA battery flexibility.",
    features: [
      "Scalable 200 kW to 500 kW / kVA modular architecture (up to 10 × 50 kW power modules)",
      "Live Swap touch-safe design: add or replace 50 kW power modules while UPS is online",
      "Up to 99% efficiency in patented eConversion mode (Class 1 IEC 62040-3 protection)",
      "Wide 380 / 400 / 415 / 440 / 480 V AC 3-phase input/output, 40–70 Hz, 65 kA Icw",
      "0.5 leading to 0.5 lagging load power factor without derating; Crest factor 3",
      "Supports external Li-Ion, VRLA, and Ni-Cd battery banks (384 V discharge voltage)",
      "Touch screen LCD interface and embedded Network Management Card 4; ENERGY STAR V2.0",
    ],
    highlights: [
      "Available as 0 kW frame (GVL0K500DS) and 200, 300, 400, 500 kW systems (Start-up 5x8)",
      "Compact 85 cm width footprint (197 × 85 × 92.5 cm, IP20, White)",
      "Redundant N+1 module capability on 200 / 300 / 400 kW configurations",
      "Supplied, sized, installed & supported across Gujarat by Powerforce",
    ],
    variants: [
      {
        slug: "gvl0k500ds",
        partNumber: "GVL0K500DS",
        name: "Galaxy VL UPS Scalable to 500 kW 400 V (Frame)",
        capacity: "0 – 500 kW / kVA (Scalable)",
        image: "/schneider/gvl0k500ds.png",
        summary:
          "GVL0K500DS — Scalable 400 V 3-phase UPS frame for up to 10 power modules (supplied without power modules), embedded NMC 4 & 5x8 start-up.",
        about:
          "The Schneider Electric Galaxy VL UPS scalable to 500 kW, 400 V (GVL0K500DS) is a modular, high-density 400 V 3-phase UPS frame supporting up to 10 power modules (0 kW base frame supplied without power modules) for custom capacity configuration, complete with embedded Network Management Card 4 and 5x8 start-up service.",
        features: [
          "Configurable up to 500 kVA / 500 kW (frame for up to 10 power modules; 0 kW installed)",
          "Main Input & Output Voltage: 400 V AC 3 phases (380 V / 415 V)",
          "Battery Compatibility: External Lead-acid or Li-Ion sold separately",
          "UPS Connectivity: Embedded Network Management Card 4; Color: White",
          "Includes 5x8 start-up service and 12-month contractual warranty",
        ],
        specs: [
          ["Part Number", "GVL0K500DS"],
          ["Product Range", "Galaxy VL"],
          ["Rated Power (Base Frame)", "0 kW / 0 kVA (supplied without power modules)"],
          ["Max Configurable Power", "500 kVA / 500 kW (up to 10 power modules)"],
          ["Main Input Voltage", "400 V AC 3 phases (380 V / 415 V)"],
          ["Output Voltage", "400 V AC 3 phases (380 V / 415 V)"],
          ["Battery Type", "Lead-acid or Li-Ion external (sold separately)"],
          ["UPS Connectivity", "Embedded network management card 4"],
          ["Package Dimensions (H × W × L)", "110 × 95 × 214.5 cm"],
          ["Package Weight", "496 kg"],
          ["Color & Warranty", "White | 12 months (includes 5x8 Start-up Service)"],
        ],
      },
      {
        slug: "gvl200k500ds",
        partNumber: "GVL200K500DS",
        name: "Galaxy VL UPS 200 scalable to 500 kW 400/480 V",
        capacity: "200 – 500 kW / kVA",
        image: "/schneider/gvl200k500ds.png",
        summary:
          "GVL200K500DS — 200 kW (4 modules + 6 free slots, redundant) scalable to 500 kW, 400/480 V 3-phase UPS with 65 kA Icw & 5x8 start-up.",
        about:
          "The Schneider Electric Galaxy VL UPS 200 scalable to 500 kW, 400/480 V (GVL200K500DS) delivers 200 kW / 200 kVA of redundant modular power with 4 installed power modules and 6 free slots for growth up to 500 kW. Features < 1% linear / < 5% non-linear output THD, 65 kA Icw, touchscreen LCD, embedded NMC 4, and 5x8 start-up service.",
        features: [
          "Rated Power: 200 kW / 200 kVA scalable to 500 kW / 500 kVA (4 modules, 6 free slots, Redundant: Yes)",
          "Input & Output: 380 / 400 / 415 / 440 / 480 V AC 3 phases, 40–70 Hz, 65 kA Icw",
          "Output THD: < 1% linear load and < 5% non-linear load; Crest factor 3",
          "Load PF: 0.5 leading to 0.5 lagging without derating; Overload: 10 min @ 125%, 60 s @ 150%",
          "Dimensions: 197 × 85 × 92.5 cm (H×W×D), Net Weight: 550 kg (Package: 620 kg)",
        ],
        specs: [
          ["Part Number", "GVL200K500DS"],
          ["Product Range", "Galaxy VL"],
          ["Rated Power", "200 kW / 200 kVA (scalable to 500 kW / 500 kVA)"],
          ["Power Modules & Redundancy", "4 modules installed + 6 free slots | Redundant: Yes"],
          ["Input & Output Voltage", "380 / 400 / 415 / 440 / 480 V AC 3 phases (40–70 Hz)"],
          ["Max Short-Time Withstand (Icw)", "65 kA"],
          ["Input THD & Load Power Factor", "< 5% full load | 0.5 leading to 0.5 lagging"],
          ["Output THD & Crest Factor", "< 1% linear / < 5% non-linear | Crest factor 3"],
          ["Overload Operation", "10 min at 125% / 60 s at 150%"],
          ["Battery Type & Discharge Voltage", "External Li-Ion, VRLA, Ni-Cd | 384 V"],
          ["Control & Connectivity", "Touch screen LCD | Embedded network management card 4"],
          ["Dimensions (H × W × D) & Weight", "197 × 85 × 92.5 cm | 550 kg (net)"],
          [
            "Certifications & IP Rating",
            "IEC 62040-1-1/2/3, UL 1778 5th, VFI-SS-111, ENERGY STAR V2.0 | IP20",
          ],
          ["Warranty & Service", "12 months | Includes 5x8 Start-up Service"],
        ],
      },
      {
        slug: "gvl300k500ds",
        partNumber: "GVL300K500DS",
        name: "Galaxy VL UPS 300 scalable to 500 kW 400/480 V",
        capacity: "300 – 500 kW / kVA",
        image: "/schneider/gvl300k500ds.png",
        summary:
          "GVL300K500DS — 300 kW (6 modules + 4 free slots, redundant) scalable to 500 kW, 400/480 V 3-phase UPS with 65 kA Icw & 5x8 start-up.",
        about:
          "The Schneider Electric Galaxy VL UPS 300 scalable to 500 kW, 400/480 V (GVL300K500DS) delivers 300 kW / 300 kVA of redundant modular power with 6 installed power modules and 4 free slots for expansion up to 500 kW. Equipped with touchscreen LCD, embedded NMC 4, 65 kA Icw, and 5x8 start-up service.",
        features: [
          "Rated Power: 300 kW / 300 kVA scalable to 500 kW / 500 kVA (6 modules, 4 free slots, Redundant: Yes)",
          "Input & Output: 380 / 400 / 415 / 440 / 480 V AC 3 phases, 40–70 Hz, 65 kA Icw",
          "Input THD < 5% full load; Load PF 0.5 leading to 0.5 lagging without derating",
          "Overload Operation: 10 minutes at 125% and 60 seconds at 150%; Crest factor 3",
          "Dimensions: 197 × 85 × 92.5 cm (H×W×D), Net Weight: 626 kg (Package: 744 kg)",
        ],
        specs: [
          ["Part Number", "GVL300K500DS"],
          ["Product Range", "Galaxy VL"],
          ["Rated Power", "300 kW / 300 kVA (scalable to 500 kW / 500 kVA)"],
          ["Power Modules & Redundancy", "6 modules installed + 4 free slots | Redundant: Yes"],
          ["Input & Output Voltage", "380 / 400 / 415 / 440 / 480 V AC 3 phases (40–70 Hz)"],
          ["Max Short-Time Withstand (Icw)", "65 kA"],
          ["Input THD & Load Power Factor", "< 5% full load | 0.5 leading to 0.5 lagging"],
          ["Crest Factor & Overload", "3 | 10 min at 125% / 60 s at 150%"],
          ["Battery Type & Discharge Voltage", "External Li-Ion, VRLA, Ni-Cd | 384 V"],
          ["Control & Connectivity", "Touch screen LCD | Embedded network management card 4"],
          ["Dimensions (H × W × D) & Weight", "197 × 85 × 92.5 cm | 626 kg (net)"],
          [
            "Certifications & IP Rating",
            "IEC 62040-1-1/2/3, UL 1778 5th, VFI-SS-111, ENERGY STAR V2.0 | IP20",
          ],
          ["Warranty & Service", "12 months | Includes 5x8 Start-up Service"],
        ],
      },
      {
        slug: "gvl400k500ds",
        partNumber: "GVL400K500DS",
        name: "Galaxy VL UPS 400 scalable to 500 kW 400/480 V",
        capacity: "400 – 500 kW / kVA",
        image: "/schneider/gvl400k500ds.png",
        summary:
          "GVL400K500DS — 400 kW (8 modules + 2 free slots, redundant) scalable to 500 kW, 400/480 V 3-phase UPS with 65 kA Icw & 5x8 start-up.",
        about:
          "The Schneider Electric Galaxy VL UPS 400 scalable to 500 kW, 400/480 V (GVL400K500DS) delivers 400 kW / 400 kVA of redundant modular power with 8 installed power modules and 2 free slots for expansion up to 500 kW. Includes touchscreen LCD, embedded NMC 4, 65 kA Icw, and 5x8 start-up service.",
        features: [
          "Rated Power: 400 kW / 400 kVA scalable to 500 kW / 500 kVA (8 modules, 2 free slots, Redundant: Yes)",
          "Input & Output: 380 / 400 / 415 / 440 / 480 V AC 3 phases, 40–70 Hz, 65 kA Icw",
          "Input THD < 5% full load; Load PF 0.5 leading to 0.5 lagging without derating",
          "Overload Operation: 10 minutes at 125% and 60 seconds at 150%; Crest factor 3",
          "Dimensions: 197 × 85 × 92.5 cm (H×W×D), Net Weight: 702 kg (Package: 868 kg)",
        ],
        specs: [
          ["Part Number", "GVL400K500DS"],
          ["Product Range", "Galaxy VL"],
          ["Rated Power", "400 kW / 400 kVA (scalable to 500 kW / 500 kVA)"],
          ["Power Modules & Redundancy", "8 modules installed + 2 free slots | Redundant: Yes"],
          ["Input & Output Voltage", "380 / 400 / 415 / 440 / 480 V AC 3 phases (40–70 Hz)"],
          ["Max Short-Time Withstand (Icw)", "65 kA"],
          ["Input THD & Load Power Factor", "< 5% full load | 0.5 leading to 0.5 lagging"],
          ["Crest Factor & Overload", "3 | 10 min at 125% / 60 s at 150%"],
          ["Battery Type & Discharge Voltage", "External Li-Ion, VRLA, Ni-Cd | 384 V"],
          ["Control & Connectivity", "Touch screen LCD | Embedded network management card 4"],
          ["Dimensions (H × W × D) & Weight", "197 × 85 × 92.5 cm | 702 kg (net)"],
          [
            "Certifications & IP Rating",
            "IEC 62040-1-1/2/3, UL 1778 5th, VFI-SS-111, ENERGY STAR V2.0 | IP20",
          ],
          ["Warranty & Service", "12 months | Includes 5x8 Start-up Service"],
        ],
      },
      {
        slug: "gvl500kds",
        partNumber: "GVL500KDS",
        name: "Galaxy VL UPS 500 kW 400/480 V",
        capacity: "500 kW / 500 kVA",
        image: "/schneider/gvl500kds.png",
        summary:
          "GVL500KDS — Full-capacity 500 kW / 500 kVA (10 power modules) 400/480 V 3-phase UPS with 65 kA Icw, touchscreen LCD & 5x8 start-up.",
        about:
          "The Schneider Electric Galaxy VL UPS 500 kW, 400/480 V (GVL500KDS) is a full-frame 500 kW / 500 kVA high-density 3-phase UPS populated with all 10 power modules. Engineered for medium, large, and edge data centers and critical industrial infrastructure, it includes touchscreen LCD, embedded NMC 4, 65 kA Icw, ENERGY STAR V2.0 certification, and 5x8 start-up service.",
        features: [
          "Rated Power: 500 kW / 500 kVA (10 power modules installed)",
          "Input & Output: 380 / 400 / 415 / 440 / 480 V AC 3 phases, 40–70 Hz, 65 kA Icw",
          "Input THD < 5% full load; Load PF 0.5 leading to 0.5 lagging without derating",
          "Overload Operation: 10 minutes at 125% and 60 seconds at 150%; Crest factor 3",
          "Dimensions: 197 × 85 × 92.5 cm (H×W×D), Net Weight: 778 kg (Package: 992 kg)",
        ],
        specs: [
          ["Part Number", "GVL500KDS"],
          ["Product Range", "Galaxy VL"],
          ["Rated Power", "500 kW / 500 kVA"],
          ["Power Modules", "10 modules installed (Redundant: No)"],
          ["Input & Output Voltage", "380 / 400 / 415 / 440 / 480 V AC 3 phases (40–70 Hz)"],
          ["Max Short-Time Withstand (Icw)", "65 kA"],
          ["Input THD & Load Power Factor", "< 5% full load | 0.5 leading to 0.5 lagging"],
          ["Crest Factor & Overload", "3 | 10 min at 125% / 60 s at 150%"],
          ["Battery Type & Discharge Voltage", "External Li-Ion, VRLA, Ni-Cd | 384 V"],
          ["Control & Connectivity", "Touch screen LCD | Embedded network management card 4"],
          ["Dimensions (H × W × D) & Weight", "197 × 85 × 92.5 cm | 778 kg (net)"],
          [
            "Certifications & IP Rating",
            "IEC 62040-1-1/2/3, UL 1778 5th, VFI-SS-111, ENERGY STAR V2.0 | IP20",
          ],
          ["Warranty & Service", "12 months | Includes 5x8 Start-up Service"],
        ],
      },
    ],
    specs: [
      ["Product Range", "Schneider Electric Galaxy VL"],
      ["Available Configurations", "0 kW Frame, 200, 300, 400 & 500 kW (scalable to 500 kW)"],
      ["UPS Topology", "Modular Double Conversion Online (eConversion up to 99%)"],
      ["Input & Output Voltage", "380 / 400 / 415 / 440 / 480 V AC 3 phases (40–70 Hz)"],
      ["Max Short-Time Withstand (Icw)", "65 kA"],
      ["Load Power Factor & Crest Factor", "0.5 leading to 0.5 lagging | Crest factor 3"],
      ["Overload Operation", "10 min at 125% / 60 s at 150%"],
      ["Battery Compatibility", "External Li-Ion, VRLA & Ni-Cd (384 V discharge)"],
      ["Control & Connectivity", "Touch screen LCD | Embedded network management card 4"],
      ["Dimensions (H × W × D)", "197 × 85 × 92.5 cm (IP20, White)"],
      [
        "Certifications & Warranty",
        "IEC 62040-1-1/2/3, UL 1778, VFI-SS-111, ENERGY STAR V2.0 | 12 months",
      ],
    ],
  },
  {
    slug: "galaxy-vm",
    name: "Galaxy VM",
    capacity: "160 – 200 kVA",
    phase: "3-Phase In / 3-Phase Out (400 V)",
    topology: "Double Conversion Online (With Backfeed Protection)",
    summary:
      'Highly compact, energy-efficient 3-phase UPS (160 & 200 kVA Single / Parallel, 400 V) with backfeed protection, 7" touchscreen, and built-in Modbus & NMC 3.',
    about:
      'Schneider Electric Galaxy VM is a highly compact, energy-efficient 3-phase UPS engineered for data center, facility, and industrial applications with external battery cabinets. Featuring backfeed protection, 65 kA short-time withstand current, unlimited crest factor, < 2% linear / < 3% non-linear output harmonic distortion, 7" touch screen display, built-in Modbus protocol adapter, integrated Network Management Card 3, seismic compliance, and 5x8 start-up service.',
    whoShouldChoose:
      "Ideal for data centers, industrial plants, hospitals, and commercial facilities needing compact 160 kVA or 200 kVA 400 V 3-phase power protection with external 480 V lead-acid battery cabinets and single or parallel configurations.",
    features: [
      "Available in 160 kVA / 144 kW (Single) and 200 kVA / 180 kW (Single & Parallel) 400 V models",
      "Main Input & Output: 400 V AC 3 phases (380 / 415 V), 40–70 Hz, Cos phi 1, 65 kA Icw",
      "Unlimited crest factor; < 2% linear / < 3% non-linear output harmonic distortion",
      "Output overload operation: 10 minutes at 125% and 60 seconds at 150%",
      '7" touch screen display, built-in Modbus protocol adapter & embedded Network Management Card 3',
      "Includes dust filter, top/bottom cable entry, seismic compliance & backfeed protection",
      "Supports external 480 V lead-acid battery cabinets (384 V discharge voltage)",
    ],
    highlights: [
      "Part Numbers: GVMSB160KHS, GVMSB200KHS & GVMPB200KHS (Start-up 5x8)",
      "Compact 197 × 105.2 × 85.4 cm cabinet with 65 kA Icw & GL fuse input protection",
      "UL 1778, EN/IEC 62040-1/2/3, VFI-SS-111, OSHPD seismic & CE/RCM certified",
      "Supplied, sized, installed & supported across Gujarat by Powerforce",
    ],
    variants: [
      {
        slug: "gvmsb160khs",
        partNumber: "GVMSB160KHS",
        name: "Galaxy VM 160 kVA UPS Single 400-400 V",
        capacity: "160 kVA / 144 kW",
        image: "/schneider/gvmsb160khs.png",
        summary:
          "GVMSB160KHS — 160 kVA / 144 kW Single 400 V 3-phase UPS with backfeed protection, 262 A max input, 197×105.2×85.4 cm & 699 kg.",
        about:
          'The Schneider Electric Galaxy VM 160 kVA UPS Single 400-400 V (GVMSB160KHS) is a compact, energy-efficient 3-phase UPS with backfeed protection for external 480 V lead-acid battery cabinets. Includes 7" touch screen display, built-in Modbus, embedded NMC 3, dust filter, seismic compliance, and 5x8 start-up service.',
        features: [
          "Rated Power: 160 kVA / 144 kW (Single configuration with Backfeed protection)",
          "Main Input & Output: 400 V AC 3 phases (380 / 415 V), 262 A max input, 65 kA Icw",
          "Input THD < 3% full load; Cos phi 1; Inrush current 200 A peak; GL fuse protection",
          "Output THD < 2% linear / < 3% non-linear; Unlimited crest factor",
          "Dimensions: 197 × 105.2 × 85.4 cm (H×W×D), Weight: 699 kg; Heat dissipation: 19,650 Btu/h",
        ],
        specs: [
          ["Part Number", "GVMSB160KHS"],
          ["Product Range", "Galaxy VM (Single)"],
          ["Rated Power", "160 kVA / 144 kW"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 V / 415 V), 40–70 Hz"],
          ["Maximum Input Current", "262 A (200 A peak inrush, GL fuse)"],
          ["Max Short-Time Withstand (Icw)", "65 kA"],
          ["Input PF / Cos phi / THD", "0.5 leading–0.5 lagging | Cos phi 1 | < 3% THD"],
          ["Output THD & Crest Factor", "< 2% linear / < 3% non-linear | Unlimited"],
          ["Overload & Voltage Tolerance", "10 min @ 125%, 60 s @ 150% | ±1% static"],
          ["Neutral & Bypass Input Current", "231 A | 400 A bypass current protection"],
          ["Battery System & Max Discharge", "External 480 V Lead-acid (384 V EOD) | 314 A"],
          ["Control & Connectivity", '7" touch screen | Built-in Modbus & Embedded NMC 3'],
          ["Dimensions (H × W × D) & Weight", "197 × 105.2 × 85.4 cm | 699 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 19,650 Btu/h | IP20 White"],
          ["Certifications & Warranty", "CE, C-Tick, RCM, UL 1778, VFI-SS-111 | 12 months"],
        ],
      },
      {
        slug: "gvmsb200khs",
        partNumber: "GVMSB200KHS",
        name: "Galaxy VM 200 kVA UPS Single 400-400 V",
        capacity: "200 kVA / 180 kW",
        image: "/schneider/gvmsb200khs.png",
        summary:
          "GVMSB200KHS — 200 kVA / 180 kW Single 400 V 3-phase UPS with backfeed protection, 328 A max input, 197×105.2×85.4 cm & 724 kg.",
        about:
          'The Schneider Electric Galaxy VM 200 kVA UPS Single 400-400 V (GVMSB200KHS) is a compact, energy-efficient 3-phase UPS with backfeed protection for external 480 V lead-acid battery cabinets. Features 7" touch screen display, built-in Modbus, embedded NMC 3, dust filter, seismic compliance, and 5x8 start-up service.',
        features: [
          "Rated Power: 200 kVA / 180 kW (Single configuration with Backfeed protection)",
          "Main Input & Output: 400 V AC 3 phases (380 / 415 V), 328 A max input, 65 kA Icw",
          "Input THD < 3% full load; Cos phi 1; Inrush current 200 A peak; GL fuse protection",
          "Output THD < 2% linear / < 3% non-linear; Unlimited crest factor",
          "Dimensions: 197 × 105.2 × 85.4 cm (H×W×D), Weight: 724 kg; Heat dissipation: 24,570 Btu/h",
        ],
        specs: [
          ["Part Number", "GVMSB200KHS"],
          ["Product Range", "Galaxy VM (Single)"],
          ["Rated Power", "200 kVA / 180 kW"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 V / 415 V), 40–70 Hz"],
          ["Maximum Input Current", "328 A (200 A peak inrush, GL fuse)"],
          ["Max Short-Time Withstand (Icw)", "65 kA"],
          ["Input PF / Cos phi / THD", "0.5 leading–0.5 lagging | Cos phi 1 | < 3% THD"],
          ["Output THD & Crest Factor", "< 2% linear / < 3% non-linear | Unlimited"],
          ["Overload & Voltage Tolerance", "10 min @ 125%, 60 s @ 150% | ±1% static"],
          ["Neutral & Bypass Input Current", "289 A | 400 A bypass current protection"],
          ["Battery System & Max Discharge", "External 480 V Lead-acid (384 V EOD) | 393 A"],
          ["Control & Connectivity", '7" touch screen | Built-in Modbus & Embedded NMC 3'],
          ["Dimensions (H × W × D) & Weight", "197 × 105.2 × 85.4 cm | 724 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 24,570 Btu/h | IP20 White"],
          ["Certifications & Warranty", "CE, C-Tick, RCM, UL 1778, EN/IEC 62040-1/2/3 | 12 months"],
        ],
      },
      {
        slug: "gvmpb200khs",
        partNumber: "GVMPB200KHS",
        name: "Galaxy VM 200 kVA UPS Parallel 400-400 V",
        capacity: "200 kVA / 180 kW (Parallel)",
        image: "/schneider/gvmpb200khs.jpg",
        summary:
          "GVMPB200KHS — 200 kVA / 180 kW Parallel 400 V 3-phase UPS with backfeed protection, 328 A max input, 197×105.2×85.4 cm & 724 kg.",
        about:
          'The Schneider Electric Galaxy VM 200 kVA UPS Parallel 400-400 V (GVMPB200KHS) is a compact, energy-efficient 3-phase parallel-capable UPS with backfeed protection for external 480 V lead-acid battery cabinets. Includes 7" touch screen display, built-in Modbus, embedded NMC 3, dust filter, seismic compliance, and 5x8 start-up service.',
        features: [
          "Rated Power: 200 kVA / 180 kW (Parallel configuration with Backfeed protection)",
          "Main Input & Output: 400 V AC 3 phases (380 / 415 V), 328 A max input, 65 kA Icw",
          "Input THD < 3% full load; Cos phi 1; Inrush current 200 A peak; GL fuse protection",
          "Output THD < 2% linear / < 3% non-linear; Unlimited crest factor",
          "Dimensions: 197 × 105.2 × 85.4 cm (H×W×D), Weight: 724 kg; Heat dissipation: 24,570 Btu/h",
        ],
        specs: [
          ["Part Number", "GVMPB200KHS"],
          ["Product Range", "Galaxy VM (Parallel)"],
          ["Rated Power", "200 kVA / 180 kW"],
          ["Main Input & Output Voltage", "400 V AC 3 phases (380 V / 415 V), 40–70 Hz"],
          ["Maximum Input Current", "328 A (200 A peak inrush, GL fuse)"],
          ["Max Short-Time Withstand (Icw)", "65 kA"],
          ["Input PF / Cos phi / THD", "0.5 leading–0.5 lagging | Cos phi 1 | < 3% THD"],
          ["Output THD & Crest Factor", "< 2% linear / < 3% non-linear | Unlimited"],
          ["Overload & Voltage Tolerance", "10 min @ 125%, 60 s @ 150% | ±1% static"],
          ["Neutral & Bypass Input Current", "289 A | 400 A bypass current protection"],
          ["Battery System & Max Discharge", "External 480 V Lead-acid (384 V EOD) | 393 A"],
          ["Control & Connectivity", '7" touch screen | Built-in Modbus & Embedded NMC 3'],
          ["Dimensions (H × W × D) & Weight", "197 × 105.2 × 85.4 cm | 724 kg (net)"],
          ["Acoustic & Heat Dissipation", "65 dBA | 24,570 Btu/h | IP20 White"],
          ["Certifications & Warranty", "CE, C-Tick, ETL, RCM, UL 1778 | 12 months"],
        ],
      },
    ],
    specs: [
      ["Product Range", "Schneider Electric Galaxy VM"],
      [
        "Available Models",
        "160 kVA Single (GVMSB160KHS), 200 kVA Single (GVMSB200KHS), 200 kVA Parallel (GVMPB200KHS)",
      ],
      ["Main Input & Output Voltage", "400 V AC 3 phases (380 / 415 V), 40–70 Hz"],
      ["Max Short-Time Withstand (Icw)", "65 kA"],
      ["Input THD & Cos phi", "< 3% for full load | Cos phi 1"],
      ["Output THD & Crest Factor", "< 2% linear / < 3% non-linear | Unlimited"],
      ["Overload Operation", "10 min at 125% / 60 s at 150%"],
      ["Battery System", "External 480 V Lead-acid (384 V discharge)"],
      ["Control & Connectivity", '7" touch screen | Built-in Modbus & Embedded NMC 3'],
      ["Dimensions (H × W × D)", "197 × 105.2 × 85.4 cm (IP20, White)"],
      [
        "Certifications & Warranty",
        "CE, C-Tick, RCM, UL 1778, VFI-SS-111 | 12 months (5x8 Start-up)",
      ],
    ],
  },
];

export const Route = createFileRoute("/products/schneider/")({
  head: () => ({
    meta: [{ title: "Schneider Electric UPS | Powerforce Energy Solution" }],
  }),
  component: ApcPage,
});

function ApcPage() {
  return (
    <Page
      title="Schneider Electric UPS"
      sub="Easy UPS 3S and enterprise power protection systems for server rooms, edge IT, and industrial facilities."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {apcProducts.map((p) => (
          <Link
            key={p.slug}
            to="/products/schneider/$slug"
            params={{ slug: p.slug }}
            className={`${card} group flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md`}
          >
            <div>
              <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-white p-3">
                <img
                  src={apcImages[p.slug]}
                  alt={p.name}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-primary">{p.capacity}</span>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {p.phase}
                </span>
              </div>
              <h3 className="text-lg font-bold text-foreground">{p.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{p.summary}</p>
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
