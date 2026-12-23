import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";
import { comtechVariants } from "./products.comtech.$slug";

export const Route = createFileRoute("/products/comtech")({
  head: () => ({
    meta: [
      { title: "Comtech Online UPS (10–120 kVA, up to 1000 kVA) | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Comtech Series true double-conversion online UPS systems with full DSP control, IGBT inverter, and output isolation transformer.",
      },
    ],
  }),
  component: ComtechProductPage,
});

function ComtechProductPage() {
  return (
    <ProductDetailView
      brandName="Comtech"
      brandPath="/products/ups"
      title="Comtech Series Online UPS"
      capacity="10 – 120 kVA (Range up to 1000 kVA)"
      phase="Three Phase + Neutral"
      image="/products/comtech-ups.jpg"
      summary="True double-conversion online UPS with full DSP control, IGBT inverter with output isolation transformer, 100% unbalance load capability, and N+X parallel redundancy up to 3 units."
      about="Engineered for mission-critical industrial, medical, CNC, laser, and data-centre loads, the Comtech Series Online UPS delivers clean, regulated three-phase power (380/400/415 VAC ±1%) with built-in galvanic output isolation, cold-start capability, ECO mode energy saving, and front-access servicing (60–120 kVA)."
      features={[
        "Online double-conversion with full DSP control",
        "IGBT inverter with built-in output isolation transformer",
        "100% unbalance load capability & 0.8 output power factor",
        "Generator compatible with battery cold start & auto-restart",
        "ECO mode operation & special large-surface-area heat sinks",
        "20×4 LCD display (10–50 kVA) / 7-inch touch screen (60–120 kVA)",
        "Front-access maintenance & replacement (60–120 kVA)",
        "Standard EPO, RS232, RS485, dry contacts & optional SNMP",
        "Optional N+X parallel redundancy up to 3 units",
        "Integrated input/output breakers & maintenance bypass",
      ]}
      highlights={[
        "10 kVA to 120 kVA standard models (scalable up to 200 kVA / 1000 kVA)",
        "THDV ≤ 2% (linear load) / ≤ 5% (non-linear load) with 3:1 crest factor",
        "360 V DC system compatible with VRLA, AGM, GEL, NiCd & Li-ion batteries",
        "Site survey, installation, commissioning & 24/7 AMC by Powerforce",
      ]}
      whoShouldChoose="Ideal for CNC & laser machinery, pharmaceutical & processing plants, medical imaging, networking equipment, and enterprise server rooms requiring rugged three-phase isolation."
      variants={comtechVariants.map((v) => ({
        ...v,
        to: `/products/comtech/${v.slug}`,
      }))}
      specs={[
        ["Model Series", "Comtech Online UPS (10 – 120 kVA, range up to 1000 kVA)"],
        ["Nominal Input Voltage", "380 / 400 / 415 VAC three-phase + N"],
        ["Input Voltage Range", "± 25%"],
        ["Input Frequency", "50 Hz (± 5% tolerance)"],
        ["Bypass / Eco Voltage Range", "± 20% (settable) / ± 10% (settable)"],
        ["Active Power", "8 kW (10 kVA) up to 96 kW (120 kVA)"],
        ["Output Power Factor", "0.8"],
        ["Output Voltage", "380 / 400 / 415 VAC ± 1% at full load (3-Ph + N)"],
        ["Crest Factor & THDV", "3:1 (I peak / I rms); ≤ 2% linear / ≤ 5% non-linear"],
        ["Battery Type & System DC", "VRLA AGM / GEL / NiCd / Li-ion / Supercaps · 360 V DC"],
        ["Charging", "5 A default (settable), 3-stage float/boost"],
        ["Protections", "Overload, over/under voltage, low battery, over-temp, short-circuit"],
        ["Operating Environment", "0°C – 40°C, 90% RH non-condensing, < 65 dB, IP20"],
        ["Communications", "RS232 / RS485 / Dry contacts / SNMP (Optional)"],
        ["Installation & Support", "Site survey, commissioning & 24/7 AMC by Powerforce"],
      ]}
    />
  );
}
