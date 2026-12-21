import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/site";

export const Route = createFileRoute("/products/comtech")({
  head: () => ({
    meta: [{ title: "Comtech | Powerforce Energy Solution" }],
  }),
  component: ProductCategoryItemPage,
});

function ProductCategoryItemPage() {
  return (
    <Page title="Comtech" sub="Explore Comtech solutions and models from Powerforce.">
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <h2 className="text-xl font-bold text-foreground">Comtech</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Products and specifications for Comtech will be listed here.
        </p>
      </div>
    </Page>
  );
}
