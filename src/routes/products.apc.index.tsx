import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, card } from "../components/site";

export const apcImages: Record<string, string> = {};

export interface ApcProduct {
  slug: string;
  name: string;
  capacity: string;
  phase: string;
  topology: string;
  summary: string;
  specs: Array<[string, string]>;
}

export const apcProducts: ApcProduct[] = [];

export const Route = createFileRoute("/products/apc/")({
  head: () => ({
    meta: [{ title: "APC by Schneider Electric UPS | Powerforce Energy Solution" }],
  }),
  component: ApcPage,
});

function ApcPage() {
  return (
    <Page
      title="APC by Schneider Electric UPS"
      sub="Smart-UPS, Easy UPS, Back-UPS, and Symmetra systems for server rooms, edge IT, and enterprise facilities."
    >
      <div className={`${card} flex flex-wrap items-center justify-between gap-4`}>
        <div>
          <h2 className="text-lg font-bold text-foreground">
            APC by Schneider Electric Product Lineup
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Contact our Ahmedabad engineering desk for current APC by Schneider Electric UPS
            models, kVA sizing, and pricing.
          </p>
        </div>
        <Link
          to="/quote"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Request a Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Page>
  );
}
