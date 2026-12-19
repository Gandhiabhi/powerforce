import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const eatonImages: Record<string, string> = {
  "eaton-5p-ups": "/eaton/eaton-5p-ups.jpg",
  "eaton-9px-marine-ups": "/eaton/eaton-9px-marine-ups.jpg",
  "eaton-9px-lithium-ion-ups": "/eaton/eaton-9px-lithium-ion-ups.jpg",
  "eaton-5s-ups": "/eaton/eaton-5s-ups.jpg",
  "eaton-5s-workstation-ups": "/eaton/eaton-5s-ups.jpg",
  "eaton-9sx-ups": "/eaton/eaton-9sx-ups.jpg",
  "eaton-5sc-ups": "/products/online-ups.jpg",
  "tripp-lite-series-smartpro-ups": "/eaton/tripp-lite-series-smartpro-ups.jpg",
  "eaton-dxrt-15-20kw-ups": "/eaton/eaton-dxrt-15-20kw-ups.jpg",
  "eaton-bladeups": "/eaton/eaton-bladeups.jpg",
  "eaton-9395-ups-family": "/eaton/eaton-9395-ups-family.jpg",
  "power-xpert-9395p-ups": "/eaton/power-xpert-9395p-ups.jpg",
  "eaton-93e-ups": "/eaton/eaton-93e-ups.jpg",
  "eaton-93e-15-200kva-ups": "/eaton/eaton-93e-ups.jpg",
  "eaton-93t-ups": "/eaton/eaton-93t-ups.jpg",
  "eaton-93pm-ups-30-500-kva": "/eaton/eaton-93pm-ups-30-500-kva.jpg",
  "eaton-93pr-ups": "/eaton/eaton-93pr-ups.jpg",
  "eaton-93pm-ups": "/eaton/eaton-93pm-ups.jpg",
  "eaton-9phd-marine-ups": "/eaton/eaton-9phd-marine-ups.jpg",
  "eaton-9355-ups": "/eaton/eaton-9355-ups.jpg",
  "eaton-93ps-marine-ups": "/eaton/eaton-93ps-marine-ups.jpg",
  "eaton-9155-marine-ups": "/eaton/eaton-9155-marine-ups.jpg",
  "eaton-9pxm-ups": "/eaton/eaton-9pxm-ups.jpg",
  "eaton-emergency-lighting-ups": "/eaton/eaton-emergency-lighting-ups.jpg",
  "eaton-9px-ups": "/eaton/eaton-9px-ups.jpg",
  "eaton-9px-single-phase-ups": "/eaton/eaton-9px-ups.jpg",
  "eaton-9phd-industrial-ups": "/eaton/eaton-9phd-industrial-ups.jpg",
  "eaton-5px-ups": "/eaton/eaton-5px-ups.jpg",
  "eaton-9145-online-ups-10-20kva": "/eaton/eaton-9145-online-ups-10-20kva.jpg",
  "eaton-aurora-line-interactive-ups-with-inbuilt-batteries-600-1000va":
    "/eaton/eaton-aurora-line-interactive-ups-with-inbuilt-batteries-600-1000va.jpg",
  "eaton-micro-data-center": "/eaton/eaton-micro-data-center.jpg",
  "eaton-9e-in-online-ups-6-10kw": "/eaton/eaton-9e-in-online-ups-6-10kw.jpg",
  "eaton-3s-ups": "/products/online-ups.jpg",
  "eaton-9e-in-online-ups-1000-3000va": "/eaton/eaton-9e-in-online-ups-1000-3000va.jpg",
  "eaton-ferrups-ups": "/eaton/eaton-ferrups-ups.jpg",
  "eaton-dxrt-online-ups-6-10kw": "/eaton/eaton-dxrt-online-ups-6-10kw.jpg",
  "eaton-aurora-line-interactive-ups-with-li-ion-batteries-1000va":
    "/eaton/eaton-aurora-line-interactive-ups-with-li-ion-batteries-1000va.jpg",
  "eaton-9395xr-ups": "/eaton/eaton-9395xr-ups.jpg",
};

export const eatonProducts = [
  {
    slug: "eaton-5p-ups",
    name: "Eaton 5P UPS",
    capacity: "550 – 3000 VA",
    phase: "Single Phase",
    summary:
      "The Eaton 5P UPS is an enterprise-class backup power solution available as a tower UPS, wall mount UPS, and rackmount UPS. Several models are available as a compact UPS - which are 2U in height.",
  },
  {
    slug: "eaton-9px-marine-ups",
    name: "Eaton 9PX Marine UPS",
    capacity: "3 kW",
    phase: "Single Phase",
    summary:
      "The Eaton 9PX Marine is the first UPS in its class to provide Unity power factor (VA=W). It delivers 11% more power than any other UPS. Energy Star qualified, the 9PX Marine provides the hi.",
  },
  {
    slug: "eaton-9px-lithium-ion-ups",
    name: "Eaton 9PX Lithium-ion UPS",
    capacity: "1 – 6 kVA",
    phase: "Single Phase",
    summary:
      "Eaton 9PX Lithium-ion UPS The Eaton 9PX lithium-ion rackmount and tower UPS provides 8 to 10 years of life expectancy for UPS and batteries. The 9PX lithium-ion UPS has power ratings rangin.",
  },
  {
    slug: "eaton-5s-ups",
    name: "Eaton 5S UPS",
    capacity: "550 – 1500 VA",
    phase: "Single Phase",
    summary:
      "Eaton 5S UPS The 5S displays critical UPS information on battery time and outage tracking through an available, user-friendly LCD interface. This desktop UPS also provides surge protection.",
  },
  {
    slug: "eaton-9sx-ups",
    name: "Eaton 9SX UPS",
    capacity: "700 – 3000 VA",
    phase: "Single Phase",
    summary:
      "With robust online double-conversion power protection, zero transfer time to battery, continuous filtering of power, and an internal, automatic static bypass, the Eaton 9SX tower UPS consistently d.",
  },
  {
    slug: "eaton-5sc-ups",
    name: "Eaton 5SC UPS",
    capacity: "500 – 1500 VA",
    phase: "Single Phase",
    summary:
      "Eaton 5SC UPS The Eaton 5SC UPS provides high-quality output voltage for wider compatibility with today - s active power factor corrected (PFC) power supplies in sensitive IT equipment. Wit.",
  },
  {
    slug: "eaton-5s-workstation-ups",
    name: "Eaton 5S UPS",
    capacity: "550 – 1500 VA",
    phase: "Single Phase",
    summary:
      "The Eaton 5S UPS provides cost-effective line-interactive backup power and voltage regulation for small and medium businesses with workstations, desktop PCs, telephone equipment and POS applications.",
  },
  {
    slug: "tripp-lite-series-smartpro-ups",
    name: "Tripp Lite series SmartPro UPS",
    capacity: "750 – 3000 VA",
    phase: "Single Phase",
    summary:
      "The Tripp Lite series SmartPro UPS provides reliable power protection and battery backup for IT equipment. Available in a 2U rack/tower format, this line-interactive UPS delivers the most watts.",
  },
  {
    slug: "eaton-dxrt-15-20kw-ups",
    name: "Eaton DXRT 15-20kW UPS",
    capacity: "15 – 20 kW",
    phase: "Three Phase",
    summary:
      "Eaton DXRT 15-20kW UPS provide stable power for critical IT infrastructure device Industrial, Manufacturing and Medical device.The UPS use advanced technology to improve the double conversion effic.",
  },
  {
    slug: "eaton-bladeups",
    name: "Eaton BladeUPS",
    capacity: "12 – 60 kW",
    phase: "Three Phase",
    summary:
      "Eaton will, of course, continue to provide services and replacement parts for the BladeUPS. If you're looking for a replacement UPS, the Eaton 93PX 3Phase UPS is the replacement offering coming.",
  },
  {
    slug: "eaton-9395-ups-family",
    name: "Eaton 9395 UPS family",
    capacity: "200 – 1200 kVA",
    phase: "Three Phase",
    summary:
      "The Eaton 9395 UPSs provide industry-leading efficiency and scalable battery runtimes in a small footprint. Large data centers, healthcare applications, multi-tenant data centers, light industr.",
  },
  {
    slug: "power-xpert-9395p-ups",
    name: "Power Xpert 9395P UPS",
    capacity: "250 – 1200 kVA",
    phase: "Three Phase",
    summary:
      "Power Xpert 9395P UPS The Power Xpert 9395P UPS provides the benefits of high double conversion efficiency and greater power density, gained from the most recent technological developments in p.",
  },
  {
    slug: "eaton-93e-ups",
    name: "Eaton 93E UPS",
    capacity: "15 – 200 kVA",
    phase: "Three Phase",
    summary:
      "The Eaton 93E UPS is three-phase, double-conversion online UPS that helps you address your biggest data center challenges: operating costs, remote management and unplanned downtime. With intern.",
  },
  {
    slug: "eaton-93e-15-200kva-ups",
    name: "Eaton 93E UPS",
    capacity: "15 – 200 kVA",
    phase: "Three Phase",
    summary:
      "The Eaton 93E UPS delivers simply effective power protection for electrical and IT applications. It offers a lower Total Cost of Ownership (TCO) through a combination of energy-efficiency, high.",
  },
  {
    slug: "eaton-93t-ups",
    name: "Eaton 93T UPS",
    capacity: "15 – 200 kW",
    phase: "Three Phase",
    summary:
      "Eaton 93T UPS offers lower total cost of ownership, maximum availability, resiliency, reliability, safety, and efficiency with more than 60 years of Eaton experience. It is ideal for IT applica.",
  },
  {
    slug: "eaton-93pm-ups-30-500-kva",
    name: "Eaton 93PM UPS 30-500 kVA",
    capacity: "30 – 500 kVA",
    phase: "Three Phase",
    summary:
      "The performance of Eaton 93PM UPS is proven with over 500 MVA installed capacity globally. It provides the highest availability for mission-critical applications at the lowest Total Cost of Own.",
  },
  {
    slug: "eaton-93pr-ups",
    name: "Eaton 93PR UPS",
    capacity: "25 – 600 kW",
    phase: "Three Phase",
    summary:
      "Eaton 93PR UPS The 93PR UPS is developed by Eaton - s global team using Eaton - s patented advanced power electronics technology that meets military-grade requirements. This UPS amply satis.",
  },
  {
    slug: "eaton-93pm-ups",
    name: "Eaton 93PM UPS",
    capacity: "10 – 400 kW",
    phase: "Three Phase",
    summary:
      "The Eaton 93PM UPS is the perfect three-phase white or gray space solution for modern data centers. The 93PM is compatible with lithium-ion UPS batteries, which are 40 percent smaller than VRLA.",
  },
  {
    slug: "eaton-9phd-marine-ups",
    name: "Eaton 9PHD Marine UPS",
    capacity: "30 – 200 kW",
    phase: "Three Phase",
    summary:
      "Eaton 9PHD Marine UPS is a reliable and efficient, state of the art UPS solution that can be configured for a range of marine & offshore applications. It brings the benefits of modern, modular,.",
  },
  {
    slug: "eaton-9355-ups",
    name: "Eaton 9355 UPS",
    capacity: "10 – 30 kVA",
    phase: "Three Phase",
    summary:
      "The Eaton 9355 UPS (formerly the Powerware 9355) is a three-phase, double-conversion online UPS that provides a complete power protection solution. In a footprint that is up to 75 percent small.",
  },
  {
    slug: "eaton-93ps-marine-ups",
    name: "Eaton 93PS Marine UPS",
    capacity: "8 – 40 kW",
    phase: "Three Phase",
    summary:
      "Protect what most matters to you and your business: your crew, cargo/payload and company reputation. Eaton 93PS Marine UPS is designed to do all this, an insurance keeping your business running.",
  },
  {
    slug: "eaton-9155-marine-ups",
    name: "Eaton 9155 Marine UPS",
    capacity: "8 – 30 kVA",
    phase: "Single / Three Phase",
    summary:
      "With its compact design and internal batteries, the Eaton 9155 Marine UPS is ideally suited to applications requiring high power density and a small footprint. The compact design of Eaton 9155.",
  },
  {
    slug: "eaton-9pxm-ups",
    name: "Eaton 9PXM UPS",
    capacity: "4 – 20 kVA",
    phase: "Single Phase",
    summary:
      "The Eaton 9PXM UPS is a scalable, modular UPS that combines the highest levels of reliability and the lowest total cost of ownership. Eaton - s 9PXM enables you to build a mission critical powe.",
  },
  {
    slug: "eaton-emergency-lighting-ups",
    name: "Eaton Emergency Lighting UPS",
    capacity: "10 – 200 kVA",
    phase: "Three Phase",
    summary:
      "Eaton Emergency Lighting UPS Appropriate and effective emergency lighting systems are vital to facilitate occupant egress during an emergency, such as a building fire or other dangerous situation.",
  },
  {
    slug: "eaton-9px-ups",
    name: "Eaton 9PX UPS",
    capacity: "700 VA – 22 kVA",
    phase: "Single / Three Phase",
    summary:
      "The Eaton 9PX UPS provides energy-efficient power protection for small & medium Datacentres, IT rooms and Infrastructure. Delivering double conversion protection with 40% less energy usage 9PX.",
  },
  {
    slug: "eaton-9px-single-phase-ups",
    name: "Eaton 9PX UPS",
    capacity: "700 VA – 22 kVA",
    phase: "Single / Three Phase",
    summary:
      "The Eaton 9PX is a proven, best-in-class online double-conversion rackmount/tower UPS. The 9PX UPS features advanced battery management technology, which extends battery service life, monitors.",
  },
  {
    slug: "eaton-9phd-industrial-ups",
    name: "Eaton 9PHD Industrial UPS",
    capacity: "30 – 200 kW",
    phase: "Three Phase",
    summary:
      "Eaton 9PHD Industrial UPS is a reliable and efficient, state of the art UPS solution that can be configured for a range of industrial applications. It brings the benefits of modern, modular, IG.",
  },
  {
    slug: "eaton-5px-ups",
    name: "Eaton 5PX UPS",
    capacity: "1 – 3 kVA",
    phase: "Single Phase",
    summary:
      "Eaton will, of course, continue to provide services and replacement parts for the 5PX UPS. If you're looking for a replacement UPS, the Eaton 5PX G2 UPS is the replacement offering. The Eat.",
  },
  {
    slug: "eaton-9145-online-ups-10-20kva",
    name: "Eaton 9145 Online UPS (10-20kVA)",
    capacity: "10 – 20 kVA",
    phase: "Three Phase",
    summary:
      "Eaton 9145 Online UPS (10-20kVA) The 9145 double-conversion online UPS from Eaton affordably protects mission-critical applications from downtime, data loss and corruption. Its robust desig.",
  },
  {
    slug: "eaton-aurora-line-interactive-ups-with-inbuilt-batteries-600-1000va",
    name: "Eaton Aurora Line Interactive UPS with inbuilt batteries (600-1000VA)",
    capacity: "600 – 1000 VA",
    phase: "Single Phase",
    summary:
      "Eaton Aurora Line Interactive UPS with inbuilt batteries (600-1000VA) Eaton Aurora Line-interactive UPS affordably protects critical applications from downtime, data loss and corruption caused.",
  },
  {
    slug: "eaton-micro-data-center",
    name: "Eaton Micro Data Center",
    capacity: "3 – 10 kVA",
    phase: "Single / Three Phase",
    summary:
      "The Eaton Micro Data Center represents a cutting-edge solution for eco-friendly data center infrastructure. It combines various subsystems such as UPS, power distribution, cooling, monitoring,.",
  },
  {
    slug: "eaton-9e-in-online-ups-6-10kw",
    name: "Eaton 9E IN Online UPS (6-10kW)",
    capacity: "6 – 10 kW",
    phase: "Single Phase",
    summary:
      "Eaton 9E IN Online UPS (6-10kW) Eaton 9E-IN is a true online double conversion UPS system that affordably provides Robust, Reliable, Compact and Efficient Power Management Solution for Mission.",
  },
  {
    slug: "eaton-3s-ups",
    name: "Eaton 3S UPS",
    capacity: "550 – 850 VA",
    phase: "Single Phase",
    summary:
      "The Eaton 3S UPS has reached end-of-life status. Eaton will, of course, continue to provide services and replacement parts for the 3S. If you're looking for a new UPS, the Tripp Lite by Eat.",
  },
  {
    slug: "eaton-9e-in-online-ups-1000-3000va",
    name: "Eaton 9E IN Online UPS (1000-3000VA)",
    capacity: "1000 – 3000 VA",
    phase: "Single Phase",
    summary:
      "Eaton 9E IN Online UPS (1000-3000VA) Eaton 9E IN is a true online double conversion UPS system that affordably provides Robust, Reliable, Compact and Efficient Power Management Solution for Mis.",
  },
  {
    slug: "eaton-ferrups-ups",
    name: "Eaton FERRUPS UPS",
    capacity: "500 VA – 18 kVA",
    phase: "Single Phase",
    summary:
      "Eaton will, of course, continue to provide services and replacement parts for the FERRUPS UPS. If you're looking for a new UPS, the Eaton FERRUPS FX UPS is the replacement offering. Deliver.",
  },
  {
    slug: "eaton-dxrt-online-ups-6-10kw",
    name: "Eaton DXRT Online UPS (6-10kW)",
    capacity: "6 – 10 kW",
    phase: "Single Phase",
    summary:
      "Eaton DXRT Online UPS (6-10kW) Eaton DX-RT is a true online double conversion Rack and Tower Convertible UPS system that affordably provides Robust, Reliable, Compact and Efficient Power Manage.",
  },
  {
    slug: "eaton-aurora-line-interactive-ups-with-li-ion-batteries-1000va",
    name: "Eaton Aurora Line Interactive UPS with Li-ion batteries(1000VA)",
    capacity: "1000 VA",
    phase: "Single Phase",
    summary:
      "Eaton Aurora Line Interactive UPS with Li-ion batteries(1000VA) Eaton Aurora Line-interactive UPS affordably protects critical applications from downtime, data loss and corruption caused by pow.",
  },
  {
    slug: "eaton-9395xr-ups",
    name: "Eaton 9395XR UPS",
    capacity: "1500 – 1800 kVA",
    phase: "Three Phase",
    summary:
      "The Eaton 9395XR UPS is a three phase online UPS, with power ratings from 1500  -  1800 kVA. The UPS is available in a modular form factor and is compatible with Lithium-ion UPS batteries. ....",
  },
];

export const Route = createFileRoute("/products/eaton/")({
  head: () => ({
    meta: [{ title: "Eaton UPS | Powerforce Energy Solution" }],
  }),
  component: EatonPage,
});

function EatonPage() {
  return (
    <Page
      title="Eaton UPS"
      sub="Backup power, online double-conversion, and line-interactive UPS systems engineered for IT, commercial, and industrial reliability."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {eatonProducts.map((item) => {
          const img = eatonImages[item.slug] ?? "/products/online-ups.jpg";
          return (
            <Link
              key={item.slug}
              to="/products/eaton/$slug"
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
