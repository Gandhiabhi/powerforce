import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const vertivImages: Record<string, string> = {
  "liebert-exl-s1": "/vertiv/liebert-exs-family.webp",
  "vertiv-liebert-ita2": "/vertiv/liebert-ita2-5kva---40kva---image00.jpg",
  "vertiv-trinergy-cube":
    "/vertiv/trinergy-1500-1600-1000x1000-qleft-vertiv-ups-web-optimized.webp",
  "vertiv-powerups-9000": "/vertiv/1000x1000-powerups9000.webp",
  "vertiv-liebert-exm2": "/vertiv/800x600-liebert-exm2-323228.jfif",
  "vertiv-liebert-apm2": "/vertiv/liebert-amp2.webp",
  "vertiv-energycore-lithium-ion": "/vertiv/1000x1000-energycoreli7-front.webp",
  "liebert-nxc": "/vertiv/800x600-s600-3x1---right1.webp",
  "liebert-aps": "/vertiv/cp-ups-508x635-aps_15b_01-lsa.png",
  "liebert-gxt5": "/vertiv/1000x1000-liebert_gxe-6kva-rack1.jpg",
  "liebert-psi5": "/vertiv/800x600-winner-pro-pf0.9-3k-front.webp",
  "liebert-hipulse-u": "/vertiv/cp-ups-in-508x635-liebert-hipulse-u-30kva-500kva-lsa.png",
  "liebert-powerwave-2000":
    "/vertiv/vertiv-powerups-6000-industrial-imagery_front-angle-1000x1000.webp",
  "vertiv-powerups-9000-modular": "/vertiv/1000x1000-powerups9000.webp",
  "vertiv-liebert-gxte": "/vertiv/1000x1000-liebert-gxt-mt-ex.webp",
  "liebert-exm": "/vertiv/800x600-liebert-exm2-323228.jfif",
  "liebert-apm": "/vertiv/cp-ups-508x635-in-apm_30-300kva-lsa.jfif",
  "liebert-e4-uhv":
    "/vertiv/vertiv-powernexus-mv-ups_product-imagery_image-product-family-02_1000x1000.webp",
  "liebert-exl-s1-250-1100": "/vertiv/liebert-exs-family.webp",
  "liebert-gxt-mt-plus-cx": "/vertiv/800x600-liebert-gxt-mt-cx4-1k-sb-1kva-en-in.jfif",
  "liebert-gxt-mt-plus-20-kva": "/vertiv/800x600-gxt-mt-cxi_123kva_12012022-1.jfif",
  "liebert-ita2-5-20-kva": "/vertiv/800x600-vertiv-liebert-ita2-tower-mounted-type.webp",
  "liebert-super-400d": "/vertiv/800x600-cp-ups-in-liebert-s600e.webp",
  "liebert-80-enet": "/vertiv/cp-ups-in-508x635-liebert-sx-60kva-200kva-lsa.jfif",
  "vertiv-hpl-lithium-ion": "/vertiv/1000x1000-hpl-li-bess.webp",
  "liebert-ita2-10-kva": "/vertiv/liebert-ita2-5kva---40kva---image00.jpg",
  "liebert-apm-150-300": "/vertiv/cp-ups-508x635-in-apm_30-300kva-lsa.jfif",
  "vertiv-edge": "/vertiv/800x600-31324-2-models.webp",
  "liebert-micro-pod": "/vertiv/800x600-af4.jfif",
  "liebert-rack-power-switch": "/vertiv/apm-500-with-single-switch.webp",
  "vertiv-battery-monitoring-unit": "/vertiv/800x600-cp-ups-ibmu-aa-13-274170.jfif",
  "liebert-apm-30-150": "/vertiv/cp-ups-508x635-in-apm_18-90kva-f.jfif",
  "liebert-80-net": "/vertiv/cp-ups-508x635-in-nps-f.jfif",
  "liebert-gxt-mt-plus-1-3-kva": "/vertiv/800x600-gxt-mtgen2-vertiv.webp",
  "liebert-gxt-mt-plus-6-10-kva": "/vertiv/cp-ups-800x600-liebert_gxt_mt-6-10kva-rsa.webp",
  "liebert-nxa": "/vertiv/800x600-vertiv-liebert-mtp-60-200-kva.webp",
  "liebert-ita2-ups": "/vertiv/liebert-ita2-5kva---40kva---image00.jpg",
  "liebert-hipulse-e": "/vertiv/cp-ups-508x635-in-hipulse-ex-80-200kva-f.webp",
  "liebert-gxt-rt-plus": "/vertiv/gxtmt_plus-lx_800x600_296885.webp",
  "liebert-gxt-mt-plus-20-kva-3ph": "/vertiv/liebert-gxt-mtx-6kva.png",
  "liebert-powerbank-600": "/vertiv/800x600-liebert-powerbank-600-rt-3-x-1.webp",
  "vertiv-liebert-iton": "/vertiv/800x600-31324-2-models.webp",
  "vertiv-liebert-edge-2000": "/vertiv/800x600-winner-pro-pf0.9-3k-front.webp",
  "vertiv-liebert-1000-va": "/vertiv/800x600-liebert-powerbank-600-rt-3-x-1.webp",
  "vertiv-liebert-ita2-30-40-kva": "/vertiv/800x600-vertiv-liebert-ita2-tower-mounted-type.webp",
  "vertiv-liebert-iton-cx": "/vertiv/800x600-31324-2-models.webp",
  "vertiv-powerassist-ups": "/vertiv/cp-ups-508x635-in-nps-i-and-ii-01-lsa.png",
};

export const vertivProducts = [
  {
    slug: "liebert-exl-s1",
    name: "Liebert EXL S1",
    capacity: "100 – 1200 kW",
    phase: "Three Phase",
    variants: ["100–200 kW", "250–1100 kVA", "300–1200 kW"],
    summary:
      "Transformerless monolithic UPS with up to 97% double-conversion efficiency and 99% Dynamic Online mode for large data centres.",
  },
  {
    slug: "vertiv-liebert-ita2",
    name: "Vertiv Liebert ITA2",
    capacity: "5 – 40 kVA",
    phase: "Single / Three Phase",
    variants: ["5–20 kVA (1Ph/3Ph)", "10 kVA", "30–40 kVA (3Ph)"],
    summary:
      "Compact rack/tower online UPS with unity power factor, high efficiency, and flexible battery runtime options.",
  },
  {
    slug: "vertiv-trinergy-cube",
    name: "Vertiv Trinergy Cube",
    capacity: "150 kW – 3.4 MW",
    phase: "Three Phase",
    summary:
      "Modular, hot-scalable enterprise UPS built for hyperscale data centres and mission-critical industrial facilities.",
  },
  {
    slug: "vertiv-powerups-9000",
    name: "Vertiv PowerUPS 9000",
    capacity: "250 – 1250 kW",
    phase: "Three Phase",
    variants: ["250 kW", "500 kW", "750 kW", "1000 kW", "1250 kW (Modular 3-Phase)"],
    summary:
      "High-density modular UPS delivering low total cost of ownership and hot-swappable power modules.",
  },
  {
    slug: "vertiv-liebert-exm2",
    name: "Vertiv Liebert EXM2",
    capacity: "100 – 250 kVA",
    phase: "Three Phase",
    summary:
      "Mid-to-large capacity UPS with Dynamic Online mode, intelligent paralleling, and a compact footprint for edge and commercial sites.",
  },
  {
    slug: "vertiv-liebert-apm2",
    name: "Vertiv Liebert APM2",
    capacity: "30 – 600 kVA",
    phase: "Three Phase",
    variants: ["30–150 kW", "150–300 kW", "300–600 kVA"],
    summary:
      "Modular, scalable 3-phase UPS with hot-swappable power modules and up to 97.5% double-conversion efficiency.",
  },
  {
    slug: "vertiv-energycore-lithium-ion",
    name: "Vertiv EnergyCore Lithium-Ion Battery Cabinet",
    capacity: "High-Density Li-Ion",
    phase: "Battery System",
    summary:
      "Compact lithium-ion battery cabinet with integrated BMS, longer cycle life, and reduced footprint compared to VRLA.",
  },
  {
    slug: "liebert-nxc",
    name: "Liebert NXC",
    capacity: "10 – 60 kVA",
    phase: "Three Phase",
    summary:
      "Integrated 3-phase UPS with built-in batteries, unity output power factor, and high reliability for server rooms.",
  },
  {
    slug: "liebert-aps",
    name: "Liebert APS",
    capacity: "5 – 20 kVA",
    phase: "Single / Three Phase",
    summary:
      "Fault-tolerant modular UPS with N+X redundancy and hot-swappable power & battery modules.",
  },
  {
    slug: "liebert-gxt5",
    name: "Liebert GXT5",
    capacity: "500 VA – 20 kVA",
    phase: "Single Phase",
    variants: ["500–3000 VA", "5–10 kVA", "16–20 kVA"],
    summary:
      "True double-conversion online rack/tower UPS with unity power factor and Energy Star 2.0 certification.",
  },
  {
    slug: "liebert-psi5",
    name: "Liebert PSI5",
    capacity: "800 VA – 5000 VA",
    phase: "Single Phase",
    summary:
      "Line-interactive sine-wave UPS with AVR for network closets, edge servers, and workstation protection.",
  },
  {
    slug: "liebert-hipulse-u",
    name: "Liebert HIPULSE-U",
    capacity: "80 – 500 kVA",
    phase: "Three Phase",
    summary:
      "Industrial-grade, galvanic isolation transformer-based UPS built for harsh manufacturing and process environments.",
  },
  {
    slug: "liebert-powerwave-2000",
    name: "Liebert PowerWave 2000",
    capacity: "100 – 200 kVA",
    phase: "Three Phase",
    summary:
      "High-efficiency 3-phase online UPS designed for continuous power protection in medium-to-large facilities.",
  },
  {
    slug: "vertiv-powerups-9000-modular",
    name: "Vertiv PowerUPS 9000 Modular 3-Phase",
    capacity: "250 kW – 1.25 MW",
    phase: "Three Phase",
    summary:
      "Modular 3-phase UPS engineered for hyperscale and enterprise data centres with hot-swappable power modules.",
  },
  {
    slug: "vertiv-liebert-gxte",
    name: "Vertiv Liebert GXTe",
    capacity: "1 – 10 kVA",
    phase: "Single Phase",
    summary:
      "Reliable double-conversion online UPS for commercial IT, branch offices, and edge infrastructure.",
  },
  {
    slug: "liebert-exm",
    name: "Liebert EXM",
    capacity: "10 – 250 kVA",
    phase: "Three Phase",
    summary:
      "Transformerless 3-phase UPS delivering high efficiency and flexible scalability for mid-sized data centres.",
  },
  {
    slug: "liebert-apm",
    name: "Liebert APM",
    capacity: "30 – 600 kVA",
    phase: "Three Phase",
    variants: ["30–150 kW", "150–300 kW", "Up to 600 kVA"],
    summary:
      "Modular, scalable row-based or room-based UPS with FlexPower technology for rapid capacity growth.",
  },
  {
    slug: "liebert-e4-uhv",
    name: "Liebert e4 UHV",
    capacity: "100 – 400 kVA",
    phase: "Three Phase",
    summary: "Ultra-high-voltage 3-phase UPS built for industrial and commercial power protection.",
  },
  {
    slug: "liebert-exl-s1-250-1100",
    name: "Liebert EXL S1 250–1100 kVA",
    capacity: "250 – 1100 kVA",
    phase: "Three Phase",
    summary: "Large-capacity monolithic UPS with Dynamic Online mode and intelligent paralleling.",
  },
  {
    slug: "liebert-gxt-mt-plus-cx",
    name: "Liebert GXT MT+ CX",
    capacity: "1 – 10 kVA",
    phase: "Single Phase",
    variants: ["1–3 kVA", "6–10 kVA", "10–20 kVA"],
    summary:
      "True double-conversion online UPS with wide input voltage window for Indian power conditions.",
  },
  {
    slug: "liebert-gxt-mt-plus-20-kva",
    name: "Liebert GXT MT+ 10–20 kVA",
    capacity: "10 – 20 kVA",
    phase: "Three / Single Phase",
    summary:
      "Compact online UPS with high input power factor and generator compatibility for commercial loads.",
  },
  {
    slug: "liebert-ita2-5-20-kva",
    name: "Liebert ITA2 5–20 kVA",
    capacity: "5 – 20 kVA",
    phase: "Three / Single Phase",
    summary:
      "Rack/tower double-conversion UPS with unity power factor and compact 2U/3U footprint.",
  },
  {
    slug: "liebert-super-400d",
    name: "Liebert Super 400D",
    capacity: "10 – 60 kVA",
    phase: "Three Phase",
    summary:
      "Heavy-duty 3-phase online UPS engineered for industrial automation and medical imaging.",
  },
  {
    slug: "liebert-80-enet",
    name: "Liebert 80-eNET",
    capacity: "60 – 200 kVA",
    phase: "Three Phase",
    summary:
      "High-reliability 3-phase UPS with isolation transformer options for critical industrial loads.",
  },
  {
    slug: "vertiv-hpl-lithium-ion",
    name: "Vertiv HPL Lithium-Ion Battery System",
    capacity: "High-Power Li-Ion",
    phase: "Battery System",
    summary:
      "High-power lithium-ion energy storage system designed for Vertiv 3-phase UPS platforms.",
  },
  {
    slug: "liebert-ita2-10-kva",
    name: "Liebert ITA2 10 kVA",
    capacity: "10 kVA",
    phase: "Three / Single Phase",
    summary:
      "Compact 10 kVA double-conversion UPS with integrated SNMP monitoring and high efficiency.",
  },
  {
    slug: "liebert-apm-150-300",
    name: "Liebert APM 150–300 kW",
    capacity: "150 – 300 kW",
    phase: "Three Phase",
    summary: "Modular 3-phase UPS with hot-swappable power modules for enterprise data centres.",
  },
  {
    slug: "vertiv-edge",
    name: "Vertiv EDGE",
    capacity: "500 VA – 3000 VA",
    phase: "Single Phase",
    summary: "Line-interactive sine-wave UPS with high power factor (0.9) for edge IT and retail.",
  },
  {
    slug: "liebert-micro-pod",
    name: "Liebert MicroPOD",
    capacity: "Maintenance Bypass",
    phase: "Accessory",
    summary: "Maintenance bypass and power output distribution module for 1–3 kVA UPS systems.",
  },
  {
    slug: "liebert-rack-power-switch",
    name: "Liebert Rack Power Switch",
    capacity: "ATS / PDU",
    phase: "Accessory",
    summary: "Automatic transfer switch providing redundant power to single-corded rack equipment.",
  },
  {
    slug: "vertiv-battery-monitoring-unit",
    name: "Vertiv Battery Monitoring Unit",
    capacity: "Cell Monitoring",
    phase: "Monitoring",
    summary:
      "Continuous battery string and cell-level impedance, voltage, and temperature monitoring.",
  },
  {
    slug: "liebert-apm-30-150",
    name: "Liebert APM 30–150 kW",
    capacity: "30 – 150 kW",
    phase: "Three Phase",
    summary: "Scalable modular UPS with N+1 redundancy for server rooms and commercial buildings.",
  },
  {
    slug: "liebert-80-net",
    name: "Liebert 80-NET",
    capacity: "60 – 200 kVA",
    phase: "Three Phase",
    summary:
      "Robust 3-phase double-conversion UPS for continuous industrial and healthcare operations.",
  },
  {
    slug: "liebert-gxt-mt-plus-1-3-kva",
    name: "Liebert GXT MT+ 1–3 kVA",
    capacity: "1 – 3 kVA",
    phase: "Single Phase",
    summary: "Compact tower online UPS for workstations, CCTV, and small office servers.",
  },
  {
    slug: "liebert-gxt-mt-plus-6-10-kva",
    name: "Liebert GXT MT+ 6–10 kVA",
    capacity: "6 – 10 kVA",
    phase: "Single Phase",
    summary: "High-frequency online UPS with LCD status display and external battery bank support.",
  },
  {
    slug: "liebert-nxa",
    name: "Liebert NXA",
    capacity: "10 – 200 kVA",
    phase: "Three Phase",
    summary: "3-phase online UPS with DSP control and high overload capability.",
  },
  {
    slug: "liebert-ita2-ups",
    name: "Liebert ITA2 UPS",
    capacity: "5 – 40 kVA",
    phase: "Three Phase",
    summary:
      "Next-generation compact 3-phase UPS with unity power factor and flexible rack/tower mounting.",
  },
  {
    slug: "liebert-hipulse-e",
    name: "Liebert HIPULSE-E",
    capacity: "80 – 500 kVA",
    phase: "Three Phase",
    summary: "Industrial 3-phase UPS with built-in galvanic isolation transformer.",
  },
  {
    slug: "liebert-gxt-rt-plus",
    name: "Liebert GXT RT+",
    capacity: "1 – 3 kVA",
    phase: "Single Phase",
    summary: "Convertible rack/tower online UPS for network closets and edge servers.",
  },
  {
    slug: "liebert-gxt-mt-plus-20-kva-3ph",
    name: "Liebert GXT MT+ 20 kVA (3-Ph)",
    capacity: "20 kVA",
    phase: "Three Phase",
    summary: "3-phase input, 1-phase/3-phase output online UPS for commercial facilities.",
  },
  {
    slug: "liebert-powerbank-600",
    name: "Liebert Powerbank 600",
    capacity: "600 VA",
    phase: "Single Phase",
    summary: "Compact offline/line-interactive UPS for desktop PCs and POS terminals.",
  },
  {
    slug: "vertiv-liebert-iton",
    name: "Vertiv Liebert Iton",
    capacity: "600 – 2000 VA",
    phase: "Single Phase",
    summary: "Economical line-interactive UPS with AVR for home offices and small workstations.",
  },
  {
    slug: "vertiv-powerassist-ups",
    name: "Vertiv PowerAssist UPS",
    capacity: "Modular Bypass",
    phase: "Accessory",
    summary: "Power distribution and bypass unit for seamless UPS maintenance.",
  },
];

export const Route = createFileRoute("/products/vertiv/")({
  head: () => ({
    meta: [
      { title: "Vertiv Liebert UPS | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Vertiv Liebert online UPS systems including ITA2, GXT5, GXT MT+, EXM2, APM2, and EXL S1 for data centers, offices, and industrial plants across Gujarat.",
      },
    ],
  }),
  component: VertivPage,
});

function VertivPage() {
  return (
    <Page
      title="Vertiv"
      sub="Critical power and Liebert UPS systems engineered for data centres, commercial, and industrial applications."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {vertivProducts.map((item) => {
          const img = vertivImages[item.slug] ?? "/vertiv/liebert-ita2-5kva---40kva---image00.jpg";
          return (
            <Link
              key={item.slug}
              to="/products/vertiv/$slug"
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
