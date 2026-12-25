import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { Page, card, company } from "../components/site";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You | Powerforce Energy Solution" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content:
          "Thank you for submitting your quote request to Powerforce Energy Solution Pvt. Ltd.",
      },
    ],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <Page title="Thank You" sub="Your quote request has been received by our engineering desk.">
      <div
        className={`${card} mx-auto max-w-2xl border-primary/30 bg-emerald-50/40 p-8 text-center`}
      >
        <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
        <h2 className="mt-4 text-2xl font-bold text-foreground">Quote Request Received</h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
          Thank you for contacting {company.name}. Our engineering team in Ahmedabad &amp; Vadodara
          will review your power requirements and get back to you shortly.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-4 w-4 text-primary" />
            {company.phones[0]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail className="h-4 w-4 text-primary" />
            {company.email}
          </span>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm"
          >
            Explore Products <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-2.5 text-sm font-semibold text-foreground"
          >
            Submit Another Request
          </Link>
        </div>
      </div>
    </Page>
  );
}
