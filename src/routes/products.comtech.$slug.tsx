import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailView } from "../components/product-detail";

export interface ComtechVariant {
  slug: string;
  name: string;
  capacity: string;
  image: string;
  summary: string;
  specs: Array<[string, string]>;
}

export const comtechVariants: ComtechVariant[] = [
  {
    slug: "comtech-10-30-kva",
    name: "Comtech 10 kVA – 30 kVA Online UPS",
    capacity: "10 / 15 / 20 / 30 kVA (8–24 kW)",
    image: "/products/comtech-ups.jpg",
    summary: "20×4 LCD display, castors, 125–215 kg, compact tower footprint.",
    specs: [
      ["Model Series", "Comtech Online UPS (10 / 15 / 20 / 30 kVA)"],
      ["Active Power", "8 kW / 12 kW / 16 kW / 24 kW (PF 0.8)"],
      ["Nominal Input / Output Voltage", "380 / 400 / 415 VAC 3-Ph + N (± 25% input)"],
      ["Output Regulation & THD", "± 1% · ≤ 2% linear / ≤ 5% non-linear"],
      ["Display & Mobility", "20×4 LCD Display · Castors"],
      ["System DC & Battery", "360 V DC · VRLA AGM / GEL / NiCd / Li-ion"],
      ["Dimensions & Weight", "Compact Tower · 125 – 215 kg"],
      ["Communications", "RS232 / RS485 / Dry contacts / SNMP (Optional)"],
    ],
  },
  {
    slug: "comtech-40-50-kva",
    name: "Comtech 40 kVA – 50 kVA Online UPS",
    capacity: "40 / 50 kVA (32–40 kW)",
    image: "/products/comtech-ups.jpg",
    summary: "20×4 LCD display, manual bypass switch, 280–320 kg, 460×780×1260 mm.",
    specs: [
      ["Model Series", "Comtech Online UPS (40 / 50 kVA)"],
      ["Active Power", "32 kW / 40 kW (PF 0.8)"],
      ["Nominal Input / Output Voltage", "380 / 400 / 415 VAC 3-Ph + N (± 25% input)"],
      ["Output Regulation & THD", "± 1% · ≤ 2% linear / ≤ 5% non-linear"],
      ["Display & Bypass", "20×4 LCD Display · Integrated Manual Bypass Switch"],
      ["System DC & Battery", "360 V DC · VRLA AGM / GEL / NiCd / Li-ion"],
      ["Dimensions & Weight", "460 × 780 × 1260 mm · 280 – 320 kg"],
      ["Communications", "RS232 / RS485 / Dry contacts / SNMP (Optional)"],
    ],
  },
  {
    slug: "comtech-60-120-kva",
    name: "Comtech 60 kVA – 120 kVA Online UPS",
    capacity: "60 / 80 / 100 / 120 kVA (48–96 kW)",
    image: "/products/comtech-ups.jpg",
    summary: "7-inch touch display, front-access maintenance, 530–800 kg, pallet-mounted.",
    specs: [
      ["Model Series", "Comtech Online UPS (60 / 80 / 100 / 120 kVA)"],
      ["Active Power", "48 kW / 64 kW / 80 kW / 96 kW (PF 0.8)"],
      ["Nominal Input / Output Voltage", "380 / 400 / 415 VAC 3-Ph + N (± 25% input)"],
      ["Output Regulation & THD", "± 1% · ≤ 2% linear / ≤ 5% non-linear"],
      ["Display & Access", "7-inch Touch Display · Front-Access Maintenance"],
      ["System DC & Battery", "360 V DC · VRLA AGM / GEL / NiCd / Li-ion"],
      ["Weight & Mounting", "530 – 800 kg · Pallet-mounted"],
      ["Communications", "RS232 / RS485 / Dry contacts / SNMP (Optional)"],
    ],
  },
];

export const Route = createFileRoute("/products/comtech/$slug")({
  head: ({ params }) => {
    const variant = comtechVariants.find((v) => v.slug === params.slug);
    return {
      meta: [
        {
          title: `${variant?.name ?? "Comtech Online UPS"} | Powerforce Energy Solution`,
        },
      ],
    };
  },
  component: ComtechVariantPage,
});

function ComtechVariantPage() {
  const { slug } = Route.useParams();
  const variant = comtechVariants.find((v) => v.slug === slug);
  const title = variant?.name ?? "Comtech Series Online UPS";
  const capacity = variant?.capacity ?? "10 – 120 kVA";

  return (
    <ProductDetailView
      brandName="Comtech"
      brandPath="/products/comtech"
      title={title}
      capacity={capacity}
      phase="Three Phase + Neutral"
      image="/products/comtech-ups.jpg"
      summary={
        variant?.summary ??
        "True double-conversion online UPS with full DSP control and IGBT inverter with output isolation transformer."
      }
      about="Engineered for mission-critical industrial, medical, CNC, laser, and data-centre loads, the Comtech Series Online UPS delivers clean, regulated three-phase power (380/400/415 VAC ±1%) with built-in galvanic output isolation and N+X parallel redundancy."
      features={[
        "Online double-conversion with full DSP control",
        "IGBT inverter with built-in output isolation transformer",
        "100% unbalance load capability & 0.8 output power factor",
        "Generator compatible with battery cold start & ECO mode",
        "Standard EPO, RS232, RS485, dry contacts & optional SNMP",
        "Optional N+X parallel redundancy up to 3 units",
      ]}
      highlights={[
        "10 kVA to 120 kVA standard models (scalable up to 1000 kVA)",
        "THDV ≤ 2% (linear load) / ≤ 5% (non-linear load)",
        "Site survey, installation, commissioning & 24/7 AMC by Powerforce",
      ]}
      whoShouldChoose="Ideal for CNC & laser machinery, pharmaceutical & processing plants, medical imaging, and enterprise server rooms."
      variants={variant ? [{ ...variant, to: `/products/comtech/${variant.slug}` }] : undefined}
      specs={
        variant?.specs ?? [
          ["Model Series", title],
          ["Capacity", capacity],
          ["Installation & Support", "Site survey, commissioning & 24/7 AMC by Powerforce"],
        ]
      }
    />
  );
}
