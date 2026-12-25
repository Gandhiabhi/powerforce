import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { DetailSidebar, Page, card, posts, slugify } from "../components/site";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const title = posts.find((p) => slugify(p) === params.slug) ?? "Article";
    return {
      meta: [
        { title: `${title} | Powerforce Energy Solution` },
        {
          name: "description",
          content: "Technical insights on UPS systems, batteries, and power quality.",
        },
      ],
    };
  },
  component: BlogDetailPage,
});

interface ArticleContent {
  category: string;
  readTime: string;
  intro: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
  takeaways: string[];
}

const articleBody: Record<string, ArticleContent> = {
  "how-to-choose-the-right-ups": {
    category: "UPS Sizing Guide",
    readTime: "6 min read",
    intro:
      "Selecting the right Uninterruptible Power Supply (UPS) is one of the most important infrastructure decisions for any office, hospital, laboratory, server room, or manufacturing plant. An undersized or mismatched UPS can trip during peak startup surges, pass damaging electrical noise to sensitive control boards, or leave critical equipment without enough backup time during a grid failure. Understanding your load profile, UPS topology, power factor, and battery runtime requirements ensures reliable protection and lower total cost of ownership.",
    sections: [
      {
        heading: "1. Calculate Your True Connected Load in Watts and VA",
        paragraphs: [
          "Every UPS is rated in both Volt-Amperes (VA, apparent power) and Watts (W, real power). Before choosing a model, list every device that will plug into the UPS—servers, network switches, workstations, medical analyzers, POS terminals, or PLC panels—and add up their running wattage. If a nameplate lists only amps and voltage, multiply Amps × Volts to estimate VA.",
          "Because modern IT and industrial power supplies have varying power factors, never size a UPS solely by matching the VA number. Check the UPS output power factor (typically 0.8, 0.9, or unity 1.0 in modern Schneider Electric, Vertiv, Eaton, and Hitachi systems) so you know the exact real-watt capacity available.",
          "Once you have the total running load, add 20% to 30% headroom. This safety margin absorbs high inrush currents when motors, laser printers, or power supplies start simultaneously, prevents nuisance overload alarms, and leaves capacity for future expansion without replacing the entire UPS.",
        ],
      },
      {
        heading: "2. Choose the Right UPS Topology: Offline, Line-Interactive, or Online",
        paragraphs: [
          "Offline (Standby) and Line-Interactive UPS units pass utility power straight through during normal grid operation and switch to battery inverter power only when voltage drops or fails. That changeover takes 4 to 10 milliseconds. While perfectly adequate for standalone desktop PCs or basic billing counters, a 10 ms interruption or raw grid distortion can cause sensitive servers, CNC controllers, or diagnostic equipment to reboot or fault.",
          "A true Double-Conversion Online UPS continuously converts incoming AC power to DC and then inverts it back to clean, tightly regulated pure sine-wave AC. Because the inverter is always powering the load, transfer time during a power outage is zero milliseconds. Online UPS systems also isolate connected equipment from voltage sags, high-voltage surges, frequency drift, and harmonic noise—making them essential for data centers, healthcare facilities, telecom racks, and industrial automation.",
        ],
      },
      {
        heading: "3. Plan Backup Runtime and Battery Configuration",
        paragraphs: [
          "Runtime depends on both the connected watt load and the battery bank's Ampere-hour (Ah) capacity and DC bus voltage. Decide whether you need 10 to 15 minutes of backup—just enough to bridge short blackouts and allow an automatic diesel generator transfer or graceful server shutdown—or extended backup lasting several hours.",
          "For shorter runtimes, rackmount or tower UPS models with internal Sealed Maintenance-Free (SMF) batteries offer a compact footprint. For longer runtimes or harsh ambient environments, choose an external-battery model (such as UX/UXI or 3-phase frame UPS units) paired with heavy-duty SMF, tubular, or 2V VRLA battery banks and an appropriately sized battery charger so the bank recharges within 4 to 8 hours after an outage.",
        ],
      },
      {
        heading: "4. Verify Site Electrical Conditions and Service Support",
        paragraphs: [
          "Check whether your site supply is single-phase (230 V) or three-phase (400/415 V), and confirm that the UPS has a wide input voltage window and generator compatibility if you run DG backup. Look for features like internal automatic/manual bypass, LCD diagnostics, USB/RS-232 ports, and an SNMP/Intelligent Card Slot for remote monitoring.",
          "Finally, factor in local installation, commissioning, and after-sales AMC support. Powerforce conducts on-site load audits across Ahmedabad, Vadodara, and Gujarat to recommend the exact UPS capacity, topology, and battery bank tailored to your facility.",
        ],
      },
    ],
    takeaways: [
      "Use true Double-Conversion Online UPS (0 ms transfer) for servers, medical, lab, and CNC loads",
      "Size your UPS with 20–30% headroom above peak running watts for inrush currents and growth",
      "Match output power factor (0.8 / 0.9 / 1.0) and charger capacity to your real load and battery Ah",
      "Verify wide input voltage tolerance, bypass capability, and 24/7 local service coverage",
    ],
  },
  "extending-battery-life": {
    category: "Battery Care",
    readTime: "6 min read",
    intro:
      "Your UPS or inverter is only as dependable as the battery bank behind it. In commercial offices, hospitals, and industrial plants across India, premature battery failure is the number-one cause of unexpected downtime during a grid outage. Even high-grade Sealed Maintenance-Free (SMF) VRLA, tubular, and 2V VRLA cells will lose capacity years ahead of schedule if exposed to excessive heat, poor ventilation, improper charging, or neglected maintenance. Following a disciplined battery-care routine protects your backup runtime and maximizes return on investment.",
    sections: [
      {
        heading: "1. Control Ambient Temperature and Rack Ventilation",
        paragraphs: [
          "Temperature is the single largest factor affecting VRLA battery lifespan. Battery manufacturers rate design life (typically 3–5 years for standard SMF blocks and 10+ years for 2V VRLA cells) at a controlled ambient temperature of 25 °C. As a rule of thumb, every 8 °C to 10 °C rise above 25 °C cuts expected battery service life roughly in half.",
          "In Indian summers where electrical rooms can easily exceed 38–42 °C, placing battery racks inside unventilated closets or next to heat-exhausting transformers rapidly dries out the electrolyte and warps internal plates. Always position battery cabinets in a cool, ventilated, or air-conditioned room with at least 15–25 mm of airflow gap between adjacent battery blocks.",
        ],
      },
      {
        heading: "2. Avoid Chronic Undercharging, Overcharging, and Deep Discharges",
        paragraphs: [
          "Every deep discharge cycle consumes a portion of a lead-acid battery's cycle life. Repeatedly draining batteries down to zero—especially during frequent power cuts—causes irreversible lead sulfate crystallization (sulfation) on the plates, permanently reducing backup minutes.",
          "Equally critical is matching the UPS charger current to your battery bank's Ah rating. If a standard 1 A–2 A internal charger is connected to a large external battery bank, the batteries stay chronically undercharged between outages. Conversely, an incorrectly calibrated float voltage causes gassing and grid corrosion. Always verify float and boost charging voltages against the manufacturer's datasheet.",
        ],
      },
      {
        heading: "3. Maintain Clean Terminals and Water Levels (for Tubular Batteries)",
        paragraphs: [
          "Loose inter-cell links or corroded terminals create high electrical resistance, leading to localized heating, voltage drop across the string, and inaccurate low-battery alarms on the UPS. During scheduled inspections, check terminal torque using a calibrated torque wrench and keep lugs clean and lightly coated with petroleum jelly or anti-corrosion spray.",
          "If your facility uses flooded tubular inverter or solar batteries, inspect the electrolyte level indicators monthly and top up strictly with DM/distilled water—never tap water or acid—keeping the level comfortably between the minimum and maximum marks.",
        ],
      },
      {
        heading: "4. Schedule Quarterly Impedance Testing and Proactive Block Replacement",
        paragraphs: [
          "Because batteries in a UPS string are wired in series (for example, 6, 16, or 20 blocks), a single weak or shorted battery block drags down the entire string and overcharges healthy neighbors. Visual checks alone cannot spot internal plate degradation.",
          "Scheduling quarterly preventive maintenance with float-voltage logging, internal impedance/conductance testing, and controlled load-bank discharge tests identifies failing blocks early. Replacing weak cells proactively preserves the health of the rest of the bank and guarantees your UPS holds its full rated runtime when an actual blackout occurs.",
        ],
      },
    ],
    takeaways: [
      "Maintain battery room temperature near 25 °C with proper rack spacing and airflow",
      "Ensure UPS charger current and float voltage match your total Ah bank capacity",
      "Inspect terminal torque, corrosion, and (for tubular cells) distilled water levels regularly",
      "Run quarterly impedance and voltage checks to replace weak blocks before string failure",
    ],
  },
  "why-stabilizers-matter": {
    category: "Power Quality",
    readTime: "6 min read",
    intro:
      "Many businesses assume that power protection is only needed when the electricity goes out completely. In reality, voltage fluctuations—chronic low voltage during peak industrial and air-conditioning hours, sudden high-voltage surges late at night, and phase imbalances on three-phase lines—cause far more cumulative equipment damage than blackouts. Installing the right voltage stabilizer shields motors, compressors, CNC machinery, medical analyzers, and commercial HVAC systems from costly breakdowns and unplanned downtime.",
    sections: [
      {
        heading: "1. The Hidden Cost of Under-Voltage and Over-Voltage",
        paragraphs: [
          "When utility voltage sags below nominal levels (for example, dropping to 170 V on a single-phase line or 320 V on a three-phase supply), inductive loads such as motors, chillers, and compressors draw higher current to maintain torque. That excess current overheats stator windings, trips thermal relays, and steadily weakens insulation.",
          "Conversely, sudden over-voltage spikes above 250 V (single-phase) or 440 V (three-phase) stress SMPS capacitors, burn out LED drivers, and damage expensive PCB control cards in CNC machines, printing presses, and diagnostic imaging systems. Even a few seconds of severe over-voltage can cause permanent component failure.",
        ],
      },
      {
        heading: "2. How Servo Controlled Voltage Stabilizers Work",
        paragraphs: [
          "A Servo Controlled Voltage Stabilizer (SCVS) continuously monitors incoming utility voltage through a closed-loop electronic control circuit. Whenever input voltage drifts, a high-torque servo motor adjusts a carbon brush on a toroidal autotransformer (variac), feeding a buck-boost transformer that adds or subtracts voltage in real time to hold output steady within ±1% of 230 V (1-phase) or 400/415 V (3-phase).",
          "Servo stabilizers are available in both Air-Cooled designs (ideal for indoor offices, labs, and light commercial loads) and Oil-Cooled designs (built for continuous heavy-duty industrial loads up to 1500+ kVA). Because they use copper-wound transformers and handle high overload and inrush currents effortlessly, servo stabilizers remain the most reliable and cost-effective choice for factories and commercial buildings.",
        ],
      },
      {
        heading: "3. Servo Stabilizer vs. Static Voltage Stabilizer (IGBT/SCR)",
        paragraphs: [
          "While servo stabilizers correct voltage at roughly 35–60 V per second with zero waveform distortion, certain ultra-sensitive applications—such as semiconductor testing, high-speed SMT lines, and precision medical equipment—experience sub-second step fluctuations that require near-instant correction.",
          "Static Voltage Stabilizers replace mechanical variacs and motors with solid-state IGBT or SCR power electronics, achieving voltage correction in under 20 milliseconds with no moving parts. Choosing between a servo and a static stabilizer comes down to load type, fluctuation speed, and budget.",
        ],
      },
      {
        heading: "4. Combining Stabilizers with Isolation Transformers and UPS Systems",
        paragraphs: [
          "Voltage regulation solves amplitude swings, but plants running VFDs, welding sets, or heavy switching loads also generate high-frequency electrical noise and neutral-to-earth voltage. Pairing your stabilizer with an Ultra Isolation Transformer blocks common-mode spikes and ground loops.",
          "Upstream stabilization also extends the life of your Online UPS systems by keeping input voltage comfortably inside their optimal operating window. Powerforce engineers evaluate your site's phase balance, kVA demand, and fluctuation range to recommend the ideal air-cooled, oil-cooled, or static stabilizer.",
        ],
      },
    ],
    takeaways: [
      "Voltage sags overheat motors and compressors, while surges destroy SMPS and control PCBs",
      "Air-cooled & oil-cooled Servo Stabilizers deliver ±1% regulation with rugged overload handling",
      "Static Voltage Stabilizers provide sub-cycle (< 20 ms) solid-state correction for sensitive loads",
      "Pair stabilizers with Ultra Isolation Transformers when neutral-to-earth noise is present",
    ],
  },
};

const postImages: Record<string, string> = {
  "how-to-choose-the-right-ups": "/blog/choose-right-ups.jpg",
  "extending-battery-life": "/blog/extending-battery-life.jpg",
  "why-stabilizers-matter": "/products/servo-stabilizers.jpg",
};

function BlogDetailPage() {
  const { slug } = Route.useParams();
  const title = posts.find((p) => slugify(p) === slug) ?? slug.replace(/-/g, " ");
  const extra = articleBody[slug];

  return (
    <Page title={title} sub="Technical insights on UPS systems, batteries, and power quality.">
      <div className="mb-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all articles
        </Link>
      </div>
      <div className="grid gap-8 lg:grid-cols-12">
        <article className={`${card} space-y-6 lg:col-span-8`}>
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
            <img
              src={postImages[slug] ?? "/blog/choose-right-ups.jpg"}
              alt={title}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {extra?.category && (
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {extra.category}
              </span>
            )}
            {extra?.readTime && (
              <span className="text-xs font-medium text-muted-foreground">{extra.readTime}</span>
            )}
          </div>

          <h2 className="text-2xl font-bold text-foreground">{title}</h2>

          {extra ? (
            <>
              <p className="leading-relaxed text-muted-foreground">{extra.intro}</p>
              <div className="space-y-6">
                {extra.sections.map((section) => (
                  <section key={section.heading} className="space-y-3">
                    <h3 className="text-lg font-semibold text-foreground">{section.heading}</h3>
                    {section.paragraphs.map((para) => (
                      <p key={para} className="leading-relaxed text-muted-foreground">
                        {para}
                      </p>
                    ))}
                  </section>
                ))}
              </div>
            </>
          ) : (
            <p className="leading-relaxed text-muted-foreground">
              Selecting and maintaining the right power-protection equipment—whether online UPS,
              industrial batteries, or servo voltage stabilizers—directly impacts equipment lifespan
              and uptime. Contact our Ahmedabad engineering team for site-specific sizing guidance.
            </p>
          )}

          {extra && (
            <div className="rounded-xl bg-slate-50 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Key Takeaways
              </h3>
              <ul className="mt-3 space-y-2">
                {extra.takeaways.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Link
            to="/quote"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Talk to an Engineer <ArrowRight className="h-4 w-4" />
          </Link>
        </article>
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <DetailSidebar title="Need Power Advice?" />
        </div>
      </div>
    </Page>
  );
}
