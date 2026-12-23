import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { z } from "zod";
import { Page, card, company } from "../components/site";

const quoteInputSchema = z.object({
  name: z.string().trim().min(2).max(60),
  phone: z.string().regex(/^[0-9]{10}$/),
  email: z.string().trim().email().min(5).max(100),
  location: z.string().trim().max(100).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const submitQuoteFn = createServerFn({ method: "POST" })
  .inputValidator(quoteInputSchema)
  .handler(async ({ data }) => {
    const apiKey = process.env["BREVO_API_KEY"];
    const senderEmail = process.env["BREVO_SENDER_EMAIL"];
    const senderName = process.env["BREVO_SENDER_NAME"] || "Powerforce Energy Solution";
    const notifyEmail = process.env["BREVO_NOTIFY_EMAIL"];
    const sheetWebhookUrl = process.env["GOOGLE_SHEET_WEBHOOK_URL"];

    if (!apiKey || !senderEmail || !notifyEmail) {
      throw new Error("Email service is not configured.");
    }

    const emailRequest = fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: notifyEmail, name: senderName }],
        replyTo: { email: data.email, name: data.name },
        subject: `New Quote Request from ${data.name}`,
        htmlContent: [
          `<h2>New Quote Request</h2>`,
          `<p><strong>Name:</strong> ${escapeHtml(data.name)}</p>`,
          `<p><strong>Phone:</strong> +91 ${escapeHtml(data.phone)}</p>`,
          `<p><strong>Email:</strong> ${escapeHtml(data.email)}</p>`,
          `<p><strong>City / Location:</strong> ${escapeHtml(data.location || "Not provided")}</p>`,
          `<p><strong>Requirement Details:</strong><br/>${escapeHtml(data.message || "Not provided").replace(/\n/g, "<br/>")}</p>`,
        ].join(""),
      }),
    });

    const sheetRequest = sheetWebhookUrl
      ? fetch(sheetWebhookUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(data),
          redirect: "follow",
        }).catch(() => null)
      : Promise.resolve(null);

    const [res] = await Promise.all([emailRequest, sheetRequest]);

    if (!res.ok) {
      throw new Error("Failed to send quote request. Please try again or call us directly.");
    }

    return { ok: true };
  });

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Request a Quote | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Request a custom quote for UPS systems, batteries, servo stabilizers, or power services from Powerforce Energy Solution Pvt. Ltd., Ahmedabad.",
      },
    ],
  }),
  component: QuotePage,
});

export function QuoteForm() {
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      location: String(formData.get("location") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    try {
      await submitQuoteFn({ data: payload });
      window.location.assign("/thank-you");
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to submit right now. Please try again or call us directly.",
      );
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`${card} space-y-5`}>
      <div>
        <label htmlFor="quote-name" className="block text-sm font-medium text-foreground">
          Full Name *
        </label>
        <input
          id="quote-name"
          name="name"
          required
          type="text"
          minLength={2}
          maxLength={60}
          placeholder="Your name"
          onInput={(e) => {
            e.currentTarget.value = e.currentTarget.value.replace(/^\s+/, "");
          }}
          onBlur={(e) => {
            e.currentTarget.value = e.currentTarget.value.trim();
          }}
          className="mt-1.5 w-full rounded-lg border border-slate-900/40 bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-phone" className="block text-sm font-medium text-foreground">
            Phone Number *
          </label>
          <div className="mt-1.5 flex items-center overflow-hidden rounded-lg border border-slate-900/40 bg-background focus-within:border-primary">
            <span className="border-r border-slate-900/20 bg-slate-50 px-3 py-2.5 text-sm font-medium text-foreground">
              +91
            </span>
            <input
              id="quote-phone"
              name="phone"
              required
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              maxLength={10}
              placeholder="98XXXXXXXX"
              onInput={(e) => {
                e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
              }}
              className="w-full bg-transparent px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
        </div>
        <div>
          <label htmlFor="quote-email" className="block text-sm font-medium text-foreground">
            Email Address *
          </label>
          <input
            id="quote-email"
            name="email"
            required
            type="email"
            minLength={5}
            maxLength={100}
            placeholder="you@company.com"
            onInput={(e) => {
              e.currentTarget.value = e.currentTarget.value.replace(/\s+/g, "");
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-900/40 bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>
      </div>

      <div>
        <label htmlFor="quote-location" className="block text-sm font-medium text-foreground">
          City / Location
        </label>
        <input
          id="quote-location"
          name="location"
          type="text"
          minLength={2}
          maxLength={100}
          placeholder="e.g. Ahmedabad, Vadodara, Surat, Rajkot"
          onInput={(e) => {
            e.currentTarget.value = e.currentTarget.value.replace(/^\s+/, "");
          }}
          onBlur={(e) => {
            e.currentTarget.value = e.currentTarget.value.trim();
          }}
          className="mt-1.5 w-full rounded-lg border border-slate-900/40 bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
        />
      </div>

      <div>
        <label htmlFor="quote-message" className="block text-sm font-medium text-foreground">
          Requirement Details
        </label>
        <textarea
          id="quote-message"
          name="message"
          rows={4}
          maxLength={2000}
          placeholder="Describe your UPS, battery, stabilizer, or service requirement..."
          className="mt-1.5 w-full rounded-lg border border-slate-900/40 bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
        />
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-sm text-red-700"
        >
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Submit Quote Request"}
      </button>
    </form>
  );
}

function QuotePage() {
  return (
    <Page
      title="Request a Quote"
      sub="Share your load capacity, application, and location. Our engineering team will recommend the right power solution."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <QuoteForm />
        </div>

        <div className="space-y-4">
          <div className={card}>
            <h3 className="font-semibold text-foreground">Direct Contact</h3>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <strong className="font-semibold text-foreground">Head Office:</strong>{" "}
                  {company.address}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <strong className="font-semibold text-foreground">Branch Office:</strong>{" "}
                  {company.branchAddress}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>{company.phones.join(" / ")}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span>{company.email}</span>
              </div>
            </div>
          </div>

          <div className={`${card} overflow-hidden p-0`}>
            <div className="border-b px-5 py-3.5">
              <h3 className="font-semibold text-foreground">Location Map</h3>
            </div>
            <iframe
              title="Powerforce Energy Solution Location"
              src="https://maps.google.com/maps?q=Gayatri%20Apartment%2C%20Ghatlodia%20Police%20Station%2C%20Ahmedabad%20380061%2C%20Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-44 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </Page>
  );
}
