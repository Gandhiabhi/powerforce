import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Phone, Mail, MapPin, ArrowRight, Search, X, ChevronDown, Menu } from "lucide-react";

export const nav = [
  ["/about", "About"],
  ["/products", "Products"],
  ["/solutions", "Solutions"],
  ["/services", "Services"],
  ["/dealers", "Dealers"],
  ["/manufacturing", "Manufacturing"],
  ["/gallery", "Gallery"],
  ["/blog", "Blog"],
] as const;

export const company = {
  name: "Powerforce Energy Solution Pvt. Ltd.",
  shortName: "Powerforce",
  incorporated: "2012",
  domain: "www.powerforceindia.com",
  email: "powerforce.ahd@gmail.com",
  phones: ["+91 98258 37732", "+91 98254 14061"],
  address:
    "Block No. 4/40, Ground Floor, Gayatri Apartment, Opp. Ghatlodia Police Station, Ahmedabad – 380061, Gujarat, India",
  branchAddress:
    "19, Lotus Enora, Opp Rutu Villa Bungalow, New Alkapuri, Gotri Road, Vadodara - 390021",
};

export const brands = [
  "Hitachi / Hitachi Hi-Rel",
  "Vertiv (Liebert)",
  "Schneider Electric",
  "Exide",
  "Eaton",
  "BPE",
  "Comtech",
  "Luminous",
];

export const processSteps = [
  {
    step: "01",
    title: "Assess",
    desc: "Our engineers conduct a thorough on-site load study, harmonic and power-quality audit, earthing verification, and backup-runtime analysis so every kVA and Ah is sized accurately for your facility.",
  },
  {
    step: "02",
    title: "Design",
    desc: "We engineer a tailored power architecture—selecting the right Online UPS, SMF/tubular/lithium battery bank, servo voltage stabilizer, and custom switchgear or rack layout for N+1 reliability.",
  },
  {
    step: "03",
    title: "Install",
    desc: "From safe equipment dispatch and cabling to full-load bank testing and handover, our field team commissions your system cleanly with minimal disruption to your daily operations.",
  },
  {
    step: "04",
    title: "Support",
    desc: "Stay protected year-round with preventive AMC contracts, real-time battery and remote monitoring, 1–500 kVA UPS hire during shutdowns, and 24/7 breakdown response across Gujarat and India.",
  },
];

export const productCategories = [
  {
    name: "UPS",
    slug: "ups",
    image: "/products/online-ups.jpg?v=2",
    description: "Online, line-interactive & industrial backup systems for mission-critical loads.",
    items: ["Comtech", "Hitachi", "Schneider", "Vertiv", "Eaton", "Luminous"],
  },
  {
    name: "Battery",
    slug: "battery",
    image: "/products/smf-batteries.jpg?v=2",
    description: "Solar, inverter & 2V VRLA energy storage built for long-life reliability.",
    items: ["SMF", "Solar Battery", "Inverter Battery", "Two Volt VRLA"],
  },
  {
    name: "Stabilizer",
    slug: "stabilizer",
    image: "/products/servo-stabilizers.jpg",
    description:
      "Precision voltage regulation to protect sensitive industrial & commercial equipment.",
    items: ["Servo Stabilizer", "Static Stabilizer"],
  },
  {
    name: "Isolation Transformers",
    slug: "isolation-transformers",
    image: "/products/isolation-transformers.jpg",
    description: "Galvanic isolation & noise-free clean power for medical and CNC systems.",
    items: ["Ultra Isolation Transformers"],
  },
] as const;

export const products = productCategories.flatMap((c) => c.items);

export const solutions = [
  [
    "Corporate & Office",
    "Silent, dependable backup for corporate offices, routers, computers, and workplaces.",
  ],
  [
    "Business / Commercial",
    "Scalable power protection for shops, hospitals, labs, banks, and offices.",
  ],
  [
    "Data Center / Industrial",
    "Mission-critical uptime, heavy-load UPS, and electrical infrastructure.",
  ],
] as const;

export const services = [
  "UPS Maintenance Contracts",
  "Battery Monitoring",
  "Remote Monitoring",
  "UPS Hire",
  "Relocation & Disposal",
  "Installation",
  "Power Audits",
  "24/7 Breakdown Support",
];

export const dealers = ["North India", "West India", "South India", "East India"];

export const posts = [
  "How to choose the right UPS",
  "Extending battery life",
  "Why stabilizers matter",
];

export const productSlug = (t: string) => (t === "Inverter Battery" ? "inverter" : slugify(t));
export const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const card = "rounded-2xl border border-border/80 bg-card p-6 shadow-sm";

export function BrandLogo() {
  return (
    <img
      src="/powerforce-logo.png"
      alt="Powerforce Energy Solution Pvt. Ltd."
      className="h-12 w-auto object-contain xl:h-[76px]"
    />
  );
}

export function Header() {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchItems, setSearchItems] = useState<
    Array<{ label: string; subtitle?: string | undefined; to: string; searchText: string }>
  >(() =>
    products.map((p) => ({
      label: p,
      to: `/products/${productSlug(p)}`,
      searchText: p.toLowerCase(),
    })),
  );
  const searchLoadedRef = useRef(false);
  const lastY = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const submenus: Record<string, { label: string; to: string; slug: string }[]> = {
    "/products": productCategories.map((c) => ({
      label: c.name,
      to: `/products/${c.slug}`,
      slug: c.slug,
    })),
    "/solutions": solutions.map(([t]) => ({ label: t, to: "/solutions/$slug", slug: slugify(t) })),
    "/services": services.map((s) => ({ label: s, to: "/services/$slug", slug: slugify(s) })),
  };

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches =
    terms.length > 0
      ? searchItems.filter((item) => terms.every((t) => item.searchText.includes(t))).slice(0, 10)
      : [];

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
      if (!searchLoadedRef.current) {
        searchLoadedRef.current = true;
        void import("../lib/search-index")
          .then((mod) => {
            setSearchItems(mod.allSearchItems);
          })
          .catch(() => {
            searchLoadedRef.current = false;
          });
      }
    }
  }, [searchOpen]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 40) {
        setVisible(true);
      } else if (y > lastY.current + 4) {
        setVisible(false);
      } else if (y < lastY.current - 4) {
        setVisible(true);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 bg-transparent transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex w-full items-center justify-between gap-2 px-4 py-3.5 sm:px-6 xl:gap-3">
        <Link
          to="/"
          aria-label="Powerforce Home"
          className={`shrink-0 transition-all duration-300 xl:ml-14 ${
            searchOpen ? "hidden sm:block" : ""
          } ${
            scrolled
              ? "rounded-full bg-white/45 px-3 py-1 shadow-sm ring-1 ring-slate-900/10 backdrop-blur-lg xl:px-4 xl:py-1.5"
              : "bg-transparent px-0 py-1.5"
          }`}
        >
          <BrandLogo />
        </Link>

        {/* Center pill nav with dot separators + dropdowns */}
        <nav className="hidden items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[13px] font-medium text-slate-800 shadow-md ring-1 ring-slate-900/10 backdrop-blur-md lg:ml-auto lg:flex xl:gap-3 xl:px-7 xl:py-3 xl:text-[15px]">
          {nav.map(([to, n], idx) => {
            const items = submenus[to];
            const isOpen = openMenu === to;
            const isCurrent = pathname === to || pathname.startsWith(`${to}/`);
            return (
              <div
                key={to}
                className="relative flex items-center gap-2 xl:gap-3"
                onMouseEnter={() => items && setOpenMenu(to)}
                onMouseLeave={() => items && setOpenMenu(null)}
              >
                {idx > 0 && (
                  <span
                    className="hidden h-1.5 w-1.5 rounded-full bg-slate-300 xl:block"
                    aria-hidden="true"
                  />
                )}
                {items ? (
                  <div className="inline-flex items-center gap-0.5">
                    <Link
                      to={to}
                      onClick={() => setOpenMenu(null)}
                      className={`whitespace-nowrap transition-colors ${
                        isOpen || isCurrent ? "font-semibold text-primary" : "text-slate-800"
                      }`}
                    >
                      {n}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setOpenMenu(isOpen ? null : to)}
                      aria-label={`Toggle ${n} menu`}
                      className={`inline-flex items-center p-0.5 transition-colors ${
                        isOpen || isCurrent ? "text-primary" : "text-slate-800"
                      }`}
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>
                ) : (
                  <Link
                    to={to}
                    onClick={() => setOpenMenu(null)}
                    className={`whitespace-nowrap transition-colors ${
                      isCurrent ? "font-semibold text-primary" : "text-slate-800"
                    }`}
                  >
                    {n}
                  </Link>
                )}
                {items && isOpen && (
                  <div className="absolute top-full left-0 z-40 pt-3">
                    <div
                      className={`rounded-2xl border bg-white py-2 shadow-lg ${
                        items.length > 7 ? "w-[26rem]" : "w-60"
                      }`}
                    >
                      <Link
                        to={to}
                        onClick={() => setOpenMenu(null)}
                        className="block border-b px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary"
                      >
                        All {n} →
                      </Link>
                      <div className={items.length > 7 ? "grid grid-cols-2 gap-x-2" : ""}>
                        {items.map((item) => {
                          const subItems =
                            to === "/products"
                              ? productCategories.find((c) => c.slug === item.slug)?.items
                              : undefined;
                          if (subItems) {
                            return (
                              <div key={item.slug} className="group/sub relative">
                                <Link
                                  to={`/products/${item.slug}` as "/products/ups"}
                                  onClick={() => setOpenMenu(null)}
                                  className="flex items-center justify-between px-4 py-2 text-sm text-slate-700 hover:bg-muted/60 hover:text-primary"
                                >
                                  <span>{item.label}</span>
                                  <ChevronDown className="h-3.5 w-3.5 -rotate-90 text-muted-foreground" />
                                </Link>
                                <div className="invisible absolute top-0 left-full z-50 pl-1.5 opacity-0 transition-all group-hover/sub:visible group-hover/sub:opacity-100">
                                  <div className="w-60 rounded-2xl border bg-white py-2 shadow-lg">
                                    {subItems.map((sub) => (
                                      <Link
                                        key={sub}
                                        to={`/products/${productSlug(sub)}` as "/products/comtech"}
                                        onClick={() => setOpenMenu(null)}
                                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-muted/60 hover:text-primary"
                                      >
                                        {sub}
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            );
                          }
                          return (
                            <Link
                              key={item.slug}
                              to={item.to as "/solutions/$slug" | "/services/$slug"}
                              params={{ slug: item.slug }}
                              onClick={() => setOpenMenu(null)}
                              className="block px-4 py-2 text-sm text-slate-700"
                            >
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right actions: expandable search + pill CTA */}
        <div
          className={`relative flex items-center gap-2 sm:gap-3 ${
            searchOpen ? "min-w-0 flex-1 justify-end sm:flex-initial" : "shrink-0"
          }`}
        >
          {searchOpen ? (
            <div className="relative min-w-0 flex-1 sm:flex-initial">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const first = matches[0];
                  if (first) {
                    navigate({ to: first.to as "/products/comtech" });
                    setSearchOpen(false);
                    setQuery("");
                  }
                }}
                className="flex w-full items-center gap-2 rounded-full bg-white/95 px-4 py-3 shadow-md ring-1 ring-slate-900/10 backdrop-blur-md"
              >
                <Search className="h-4.5 w-4.5 shrink-0 text-primary" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="min-w-0 flex-1 bg-transparent text-[15px] leading-none text-slate-800 outline-none placeholder:text-slate-400 sm:w-44 sm:flex-initial"
                />
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery("");
                  }}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
              {matches.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 max-h-80 overflow-y-auto rounded-2xl border bg-white/95 py-1.5 shadow-lg backdrop-blur-md sm:left-auto sm:right-0 sm:w-80">
                  {matches.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to as "/products/comtech"}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                      }}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-sky-50 hover:text-primary"
                    >
                      <span className="block font-medium text-slate-800">{item.label}</span>
                      {item.subtitle && (
                        <span className="block text-xs text-slate-500">{item.subtitle}</span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md ring-1 ring-slate-900/10 backdrop-blur-md"
            >
              <Search className="h-4.5 w-4.5" />
            </button>
          )}
          <Link
            to="/quote"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/95 py-1.5 pr-4 pl-1.5 text-[13px] font-semibold text-primary shadow-md ring-1 ring-primary/25 backdrop-blur-md sm:inline-flex xl:gap-2.5 xl:py-2 xl:pr-5 xl:pl-2 xl:text-[15px]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground xl:h-8 xl:w-8">
              <ArrowRight className="h-4 w-4" />
            </span>
            <span>Get a Quote</span>
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md ring-1 ring-slate-900/10 backdrop-blur-md lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile 3-line dropdown menu */}
      {mobileOpen && (
        <nav className="mx-4 mb-3 flex flex-col gap-1 rounded-2xl border bg-white/95 p-3 text-sm font-medium text-slate-800 shadow-lg backdrop-blur-md lg:hidden">
          {nav.map(([to, n]) => {
            const isCurrent = pathname === to || pathname.startsWith(`${to}/`);
            return (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 ${
                  isCurrent ? "bg-sky-50 font-semibold text-primary" : "text-slate-700"
                }`}
              >
                {n}
              </Link>
            );
          })}
          <Link
            to="/quote"
            onClick={() => setMobileOpen(false)}
            className="mt-1 rounded-xl bg-primary px-4 py-2.5 text-center font-semibold text-primary-foreground sm:hidden"
          >
            Get a Quote
          </Link>
        </nav>
      )}
    </header>
  );
}

const defaultFaqs = [
  {
    q: "How do I choose the right UPS capacity (kVA) for my facility?",
    a: "Add up the total running wattage of your connected equipment and allow 20–30% headroom for inrush currents and future expansion. Our engineers also perform free on-site load studies across Gujarat.",
  },
  {
    q: "Do you provide installation, battery racks, and AMC support?",
    a: "Yes. Powerforce handles end-to-end delivery, cabling, custom powder-coated battery racks, full-load bank commissioning, and 24/7 preventive & breakdown AMC contracts.",
  },
  {
    q: "Which brands do you supply and service?",
    a: "We supply and support Hitachi Hi-Rel, Vertiv (Liebert), APC / Schneider Electric, Exide, Delta, BPE, Comtech, Chloride, Genus, Luminous, and Stallion.",
  },
  {
    q: "Can I rent a UPS for a temporary shutdown or corporate event?",
    a: "Yes, we offer 1 kVA to 500 kVA UPS hire with matched SMF battery banks, delivery, and on-site commissioning.",
  },
];

const faqsByPath: Record<string, { q: string; a: string }[]> = {
  "/products": [
    {
      q: "What is the difference between Online UPS and Offline UPS?",
      a: "An Online UPS provides continuous double-conversion power with zero transfer time—ideal for servers, medical labs, and CNCs. An Offline UPS switches to battery in 4–8 ms and suits desktop PCs and home offices.",
    },
    {
      q: "Should I choose SMF VRLA, Tubular, or Lithium batteries?",
      a: "SMF VRLA batteries are compact and maintenance-free for UPS racks; Tubular batteries offer deep-discharge endurance for frequent outages; Lithium (LiFePO4) packs deliver 3500–5000+ cycles and fast charging.",
    },
    {
      q: "Do your products include manufacturer warranty?",
      a: "Yes, all UPS systems, batteries, inverters, and servo stabilizers carry full OEM warranty backed by Powerforce's local service team.",
    },
  ],
  "/services": [
    {
      q: "What is included in a Powerforce UPS Maintenance Contract (AMC)?",
      a: "Our AMCs cover scheduled quarterly preventive inspections, thermal & battery impedance checks, priority 24/7 breakdown dispatch, and optional standby UPS support.",
    },
    {
      q: "How fast is your 24/7 breakdown response?",
      a: "From our Ahmedabad headquarters and regional spares stock, we provide rapid same-day or next-day engineer dispatch across Gujarat.",
    },
    {
      q: "What does a Power Audit check?",
      a: "We log voltage sags, swells, harmonics (THD), load profiles, and neutral-to-earth voltage to pinpoint and eliminate recurring equipment faults.",
    },
  ],
  "/solutions": [
    {
      q: "Can Powerforce design N+1 redundant UPS systems for data centres?",
      a: "Yes. We engineer parallel-redundant N+1 and 2N architectures up to 500+ kVA with isolation transformers, custom battery racks, and remote SCADA/SNMP monitoring.",
    },
    {
      q: "Do you handle turnkey LV/HT electrical infrastructure?",
      a: "Yes, our engineering team delivers MCC/PCC/APFC panels, servo voltage stabilizers, cabling, and full-load commissioning.",
    },
  ],
  "/dealers": [
    {
      q: "Which districts in Gujarat do you cover?",
      a: "We serve 22 districts across Gujarat including Ahmedabad, Gandhinagar, Surat, Vadodara, Rajkot, Mehsana, Anand, Bharuch, Jamnagar, Bhavnagar, Kutch, and Morbi.",
    },
    {
      q: "How can I partner with Powerforce or request local service?",
      a: "Use our Get a Quote form or call our Ahmedabad HQ desk directly at +91 98258 37732 for dealership and regional service inquiries.",
    },
  ],
  "/manufacturing": [
    {
      q: "Do you fabricate custom battery racks and electrical panels?",
      a: "Yes. We manufacture heavy-duty powder-coated CRCA battery stands, MS enclosures, and pre-wired LV/HT panels tailored to your site dimensions.",
    },
    {
      q: "What quality testing is done before dispatch?",
      a: "Every panel and unit undergoes full-load burn-in, insulation resistance, earth-continuity, and surge-withstand verification at our Ahmedabad facility.",
    },
  ],
};

export function Footer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isDetailSlug = /^\/(products|services|solutions|dealers|blog)\/.+$/.test(pathname);
  const showFaqs = !["/quote", "/privacy", "/terms"].includes(pathname) && !isDetailSlug;
  const faqs = faqsByPath[pathname] ?? defaultFaqs;

  return (
    <>
      {showFaqs && (
        <section className="border-t bg-white px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-2xl font-bold text-foreground md:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Quick answers about UPS sizing, installation, batteries, and AMC support.
            </p>
            <div className="mt-8 space-y-3">
              {faqs.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border bg-slate-50/60 px-6 py-4 open:bg-white open:shadow-sm"
                >
                  <summary className="cursor-pointer list-none font-semibold text-foreground">
                    <span className="flex items-center justify-between gap-4">
                      <span>{item.q}</span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180" />
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
      {pathname !== "/quote" && !isDetailSlug && (
        <section className="border-t bg-slate-50/70 px-6 py-12">
          <div
            className={`${card} mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center`}
          >
            <div>
              <h3 className="text-lg font-bold text-foreground">
                Need a Tailored Power Backup or Engineering Quote?
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Share your kVA requirement, backup runtime, or site details for a fast response from
                our team.
              </p>
            </div>
            <Link
              to="/quote"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}
      <footer className="relative border-t bg-gradient-to-b from-slate-900 to-slate-950 px-6 py-14 text-sm text-slate-200">
        <div className="mb-8 ml-5 max-w-xs xl:mb-0 xl:ml-0 xl:absolute xl:top-14 xl:left-16">
          <div className="inline-block rounded-xl bg-white/95 px-3 py-1.5 shadow-sm">
            <BrandLogo />
          </div>
          <div className="mt-4 text-base font-bold text-white">{company.name}</div>
          <p className="mt-2 leading-relaxed text-slate-300">
            Power-backup, power-quality, and electrical-infrastructure solutions for residential,
            commercial, industrial, and data-centre environments.
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 xl:pl-96">
          <div className="space-y-2.5 text-slate-300">
            <div className="font-semibold text-white">Contact Us</div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>
                <strong className="font-medium text-white">Head Office:</strong> {company.address}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>
                <strong className="font-medium text-white">Branch Office:</strong>{" "}
                {company.branchAddress}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-sky-400" />
              <span>{company.phones.join(" · ")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-sky-400" />
              <span>{company.email}</span>
            </div>
          </div>
          <div className="space-y-2.5">
            <div className="font-semibold text-white">Quick Links</div>
            <div className="grid grid-cols-2 gap-2 text-slate-300">
              <Link to="/about" className="hover:text-white">
                About
              </Link>
              <Link to="/products" className="hover:text-white">
                Products
              </Link>
              <Link to="/solutions" className="hover:text-white">
                Solutions
              </Link>
              <Link to="/services" className="hover:text-white">
                Services
              </Link>
              <Link to="/dealers" className="hover:text-white">
                Dealers
              </Link>
              <Link to="/quote" className="hover:text-white">
                Get a Quote
              </Link>
              <Link to="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 xl:mt-16 xl:px-10">
          <div>
            © {new Date().getFullYear()} {company.name} · {company.domain}
          </div>
          <div>Incorporated {company.incorporated} · Ahmedabad, Gujarat, India</div>
        </div>
        <div className="mt-3 text-xs text-slate-400 xl:px-10">
          This Website is designed and developed by{" "}
          <a
            href="https://www.gandhimediasolutions.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-200 underline-offset-4 hover:text-white hover:underline"
          >
            Gandhi Media Solution
          </a>
        </div>
      </footer>
      <div className="fixed right-5 bottom-5 z-40 flex flex-col gap-3">
        <a
          href="tel:+919825837732"
          aria-label="Call Powerforce"
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-primary text-primary-foreground shadow-lg outline-none transition-transform hover:scale-105"
        >
          <Phone className="h-5 w-5" />
        </a>
        <a
          href="https://wa.me/919825837732"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white shadow-lg outline-none transition-transform hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
            <path d="M12.03 2a9.97 9.97 0 0 0-8.44 15.3L2 22l4.84-1.56A9.98 9.98 0 1 0 12.03 2Zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.36-5.15-4.56-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.59c.19 0 .44-.07.69.53.25.61.85 2.09.92 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
          </svg>
        </a>
      </div>
    </>
  );
}

export function Page({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="bg-gradient-to-br from-sky-50 via-blue-50/40 to-white px-6 pt-36 pb-6">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">{title}</h1>
          {sub && (
            <p className="mt-3 max-w-2xl text-base text-muted-foreground md:text-lg">{sub}</p>
          )}
        </div>
      </section>
      <section className="px-6 py-14">
        <div className="mx-auto max-w-6xl">{children}</div>
      </section>
    </>
  );
}

export const productImages: Record<string, string> = {
  comtech: "/logo/comtech.svg",
  hitachi: "/logo/hitachi.png",
  schneider: "/logo/schneider.png",
  vertiv: "/logo/virtiv.png",
  eaton: "/logo/eaton.png",
  luminous: "/logo/luminous.png",
  "solar-battery": "/products/solar-battery.jpg?v=2",
  "inverter-battery": "/logo/exide 1.png",
  inverter: "/logo/exide 1.png",
  "two-volt-vrla": "/products/two-volt-vrla.jpg?v=2",
  smf: "/products/smf-batteries.jpg?v=2",
  "servo-stabilizer": "/products/servo-stabilizers.jpg",
  "static-stabilizer": "/products/static-stabilizer.jpg",
  "ultra-isolation-transformers": "/products/isolation-transformers.jpg",
};

export const solutionImages: Record<string, string> = {
  "corporate-and-office": "/solutions/home-office.jpg",
  "business-commercial": "/solutions/business-commercial.jpg",
  "data-center-industrial": "/solutions/data-center-industrial.jpg",
};

export const serviceImages: Record<string, string> = {
  "ups-maintenance-contracts": "/services/ups-maintenance-contracts.jpg",
  "battery-monitoring": "/services/battery-monitoring.jpg",
  "remote-monitoring": "/services/remote-monitoring.jpg",
  "ups-hire": "/services/ups-hire.jpg",
  "relocation-disposal": "/services/relocation-disposal.jpg",
  installation: "/services/installation.jpg",
  "power-audits": "/services/power-audits.jpg",
  "24-7-breakdown-support": "/services/24-7-breakdown-support.jpg",
};

export const serviceDetails: Record<string, { summary: string }> = {
  "ups-maintenance-contracts": {
    summary:
      "Preventive & comprehensive AMC plans with scheduled inspections, thermal checks, and priority spares.",
  },
  "battery-monitoring": {
    summary:
      "Impedance, voltage, and load-bank testing to catch weak cells early and maximize battery bank life.",
  },
  "remote-monitoring": {
    summary:
      "24/7 telemetry for UPS load, battery health, and fault alerts via SNMP, Modbus, and cloud dashboards.",
  },
  "ups-hire": {
    summary:
      "Flexible 1–500 kVA UPS rental units for planned shutdowns, events, and emergency backup.",
  },
  "relocation-disposal": {
    summary:
      "Safe rigging, transport, recommissioning, and eco-compliant battery & e-waste disposal.",
  },
  installation: {
    summary:
      "Turnkey site preparation, cabling, switchgear integration, and full-load commissioning.",
  },
  "power-audits": {
    summary:
      "Harmonic, power-quality, and earthing diagnostics to eliminate downtime and equipment faults.",
  },
  "24-7-breakdown-support": {
    summary:
      "Round-the-clock field engineer dispatch and rapid fault resolution across Gujarat and India.",
  },
};

export function DetailSidebar({
  title = "Need Expert Assistance?",
  subtitle = "Speak directly with our Ahmedabad engineering desk for sizing, pricing, or on-site support.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <aside className="space-y-6">
      <div className={`${card} space-y-4 bg-gradient-to-br from-sky-50/70 to-white`}>
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
        <div className="space-y-2.5 border-t pt-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-primary" />
            <span>{company.phones[0]}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-primary" />
            <span>{company.email}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>Ahmedabad, Gujarat · Pan-India Support</span>
          </div>
        </div>
        <Link
          to="/quote"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm"
        >
          Request a Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className={`${card} space-y-3`}>
        <div className="text-xs font-semibold uppercase tracking-wider text-primary">
          Why Powerforce
        </div>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Incorporated 2012 · 32+ professionals</li>
          <li>• 24/7 breakdown &amp; AMC support</li>
          <li>• Authorized partner for 11+ global brands</li>
        </ul>
      </div>
    </aside>
  );
}
