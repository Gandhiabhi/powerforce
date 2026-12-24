import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, X, ZoomIn } from "lucide-react";
import {
  Page,
  card,
  company,
  processSteps,
  productCategories,
  services,
  serviceDetails,
  serviceImages,
  slugify,
} from "../components/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Incorporated in 2012 in Ahmedabad, Gujarat, Powerforce Energy Solution Pvt. Ltd. provides UPS systems, batteries, voltage stabilizers, and electrical solutions.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeAward, setActiveAward] = useState<{
    title: string;
    issuer: string;
    image: string;
    desc: string;
  } | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let isVisible = false;

    const syncPlayback = () => {
      if (isVisible && document.visibilityState === "visible") {
        void video.play().catch(() => {
          // Ignore browser autoplay restrictions if blocked
        });
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
      video.currentTime = 0;
    };
  }, []);

  return (
    <Page
      title="About Powerforce"
      sub="Incorporated in 2012 in Ahmedabad, Gujarat — your partner for power-backup, power-quality, and electrical-infrastructure solutions."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-2xl font-bold text-foreground">Who We Are</h2>
          <blockquote className="rounded-2xl border-l-4 border-primary bg-sky-50/70 px-5 py-3.5 text-sm italic text-foreground">
            &ldquo;Serve every customer with such integrity and technical excellence that every
            client becomes our advocate.&rdquo;
          </blockquote>
          <p className="leading-relaxed text-muted-foreground">
            Headquartered in Ahmedabad, Gujarat, {company.name} (incorporated in 2012) brings
            together over three decades of leadership experience in power electronics and electrical
            infrastructure. Under the leadership of Founder{" "}
            <strong className="text-foreground">Rajendra Kalariya</strong> and Founder{" "}
            <strong className="text-foreground">Chandubhai Thumar</strong>, we have grown into one
            of Gujarat&apos;s most trusted distributors and engineering partners for industrial UPS
            systems, VRLA/tubular batteries, servo stabilizers, and turnkey electrical projects.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Backed by 32+ skilled professionals and a ready inventory of critical spares, we provide
            comprehensive coverage across Gujarat.
          </p>
        </div>
        <div className={card}>
          <h3 className="font-semibold text-foreground">Company Highlights</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Incorporated in 2012 in Ahmedabad, Gujarat</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>14+ power-backup &amp; conditioning product lines</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>End-to-end lifecycle support &amp; 24/7 breakdown response</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Gujarat-wide &amp; pan-India service capability</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14">
        <div className={`${card} overflow-hidden p-6 sm:p-8`}>
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-6">
              <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                Inside Powerforce
              </span>
              <h2 className="text-2xl font-bold text-foreground">Powerforce in Action</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                See how our Ahmedabad and Vadodara teams engineer, supply, and support
                mission-critical UPS, battery, and power-conditioning infrastructure across Gujarat.
              </p>
            </div>
            <div className="flex justify-center lg:col-span-6">
              <div className="w-full max-w-[290px] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950 shadow-sm">
                <video
                  ref={videoRef}
                  src="/about/company-video.mp4"
                  muted
                  loop
                  controls
                  playsInline
                  preload="metadata"
                  className="max-h-[480px] w-full object-contain"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Achievements &amp; Recognition</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Industry awards and OEM certifications recognizing our performance across Gujarat.
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Exide Industrial All Stars — Titanium Dealer",
              issuer: "Exide Reserve Power · 2026–2027",
              image: "/achivement/Gemini_Generated_Image_16f0b933ddd4.png",
              desc: "Certified Authorised Exide Reserve Power (Industrial) All Stars Titanium Dealer for Powerforce Energy Solution Pvt. Ltd.",
            },
            {
              title: "Emerging 3 Phase Partner — Gujarat",
              issuer: "Schneider Electric",
              image: "/achivement/life is on schneider.png",
              desc: "Recognized by Schneider Electric for excellence in three-phase UPS and critical power deployments across Gujarat.",
            },
            {
              title: "Best HBN Luminous Partner — Gujarat",
              issuer: "Schneider Electric",
              image: "/achivement/schneider eletric.png",
              desc: "Awarded Best HBN Luminous Partner in Gujarat for dependable backup power distribution and customer support.",
            },
            {
              title: "Best Emerging Up-country Easy Partner — Gujarat",
              issuer: "Schneider Electric",
              image: "/achivement/schneider.png",
              desc: "Presented to Rajendra Kalariya, Powerforce Energy Solution Pvt. Ltd., Ahmedabad, for Easy UPS solutions growth across Gujarat.",
            },
            {
              title: "Select Partner — APC & IT Solutions",
              issuer: "Schneider Electric · Since June 2022",
              image: "/achivement/schneider-select-partner.png",
              desc: "Official Account Level Certificate confirming Powerforce Energy Solution Pvt. Ltd. as a Schneider Electric Select Partner for APC and IT solutions.",
            },
          ].map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveAward(item)}
              className={`${card} group flex flex-col justify-between p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md`}
            >
              <div>
                <div className="relative mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <ZoomIn className="h-3.5 w-3.5" /> View full size
                  </span>
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {item.issuer}
                </div>
                <h3 className="mt-1.5 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeAward && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeAward.title}
          onClick={() => setActiveAward(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-5 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveAward(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex max-h-[70vh] items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-2">
              <img
                src={activeAward.image}
                alt={activeAward.title}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>
            <div className="mt-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                {activeAward.issuer}
              </div>
              <h3 className="mt-1 text-lg font-bold text-foreground">{activeAward.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{activeAward.desc}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">Our 4-Step Delivery Process</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          From initial site assessment to 24/7 lifecycle support.
        </p>

        <div className="relative mt-10 grid gap-8 md:grid-cols-2 md:gap-16">
          {/* Desktop flow arrows: 01 -> 02 (top), 02 -> 03 (right), 04 <- 03 (bottom) */}
          <svg
            viewBox="0 0 64 20"
            className="pointer-events-none absolute top-1/4 left-1/2 hidden h-5 w-14 -translate-x-1/2 -translate-y-1/2 text-primary/50 md:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 10h56m-8-7 8 7-8 7" />
          </svg>
          <svg
            viewBox="0 0 20 64"
            className="pointer-events-none absolute top-1/2 right-1/4 hidden h-14 w-5 translate-x-1/2 -translate-y-1/2 text-primary/50 md:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 2v56m-7-8 7 8 7-8" />
          </svg>
          <svg
            viewBox="0 0 64 20"
            className="pointer-events-none absolute bottom-1/4 left-1/2 hidden h-5 w-14 -translate-x-1/2 translate-y-1/2 text-primary/50 md:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M62 10H6m8-7-8 7 8 7" />
          </svg>

          {processSteps.map((s, idx) => {
            const orderClass =
              idx === 0
                ? "md:order-1"
                : idx === 1
                  ? "md:order-2"
                  : idx === 2
                    ? "md:order-4"
                    : "md:order-3";
            return (
              <div key={s.step} className={`${card} ${orderClass} flex items-start gap-4 p-7`}>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-white text-sm font-bold text-primary shadow-sm">
                  {s.step}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Featured Products</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Reliable power-backup and conditioning equipment for every scale.
            </p>
          </div>
          <Link to="/products" className="text-sm font-medium text-primary hover:underline">
            All Products →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products/${cat.slug}` as "/products/ups"}
              className={`${card} group flex flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md`}
            >
              <div>
                <div className="mb-3 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="font-semibold text-foreground">{cat.name}</div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Featured Services</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Lifecycle engineering, monitoring, and 24/7 breakdown support.
            </p>
          </div>
          <Link to="/services" className="text-sm font-medium text-primary hover:underline">
            All Services →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((item) => {
            const slug = slugify(item);
            const img = serviceImages[slug] ?? "/services/ups-maintenance-contracts.jpg";
            const summary =
              serviceDetails[slug]?.summary ??
              "End-to-end UPS, battery, and power-infrastructure support from Powerforce.";
            return (
              <Link
                key={item}
                to="/services/$slug"
                params={{ slug }}
                className={`${card} group flex flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md`}
              >
                <div>
                  <div className="mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                    <img
                      src={img}
                      alt={item}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="font-semibold text-foreground">{item}</div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {summary}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </Page>
  );
}
