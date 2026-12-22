import fs from "node:fs";
import path from "node:path";
import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches /products/two-volt-vrla and /products/two-volt-vrla/agm-vrla-solar", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/products/two-volt-vrla").at(-1)?.routeId).toBe(
      "/products/two-volt-vrla/",
    );
    expect(router.matchRoutes("/products/two-volt-vrla/agm-vrla-solar").at(-1)?.routeId).toBe(
      "/products/two-volt-vrla/$slug",
    );
    expect(router.matchRoutes("/products/smf").at(-1)?.routeId).toBe("/products/smf/");
    expect(router.matchRoutes("/products/servo-stabilizer").at(-1)?.routeId).toBe(
      "/products/servo-stabilizer/",
    );
    expect(
      router
        .matchRoutes("/products/servo-stabilizer/servo-control-oil-cooled-voltage-stabilizer")
        .at(-1)?.routeId,
    ).toBe("/products/servo-stabilizer/$slug");
    expect(
      router
        .matchRoutes("/products/servo-stabilizer/servo-control-air-cooled-voltage-stabilizer")
        .at(-1)?.routeId,
    ).toBe("/products/servo-stabilizer/$slug");
    expect(router.matchRoutes("/products/static-stabilizer").at(-1)?.routeId).toBe(
      "/products/static-stabilizer/",
    );
    expect(
      router.matchRoutes("/products/static-stabilizer/three-phase-static-voltage-stabilizer").at(-1)
        ?.routeId,
    ).toBe("/products/static-stabilizer/$slug");
    expect(
      router
        .matchRoutes("/products/static-stabilizer/single-phase-static-voltage-stabilizer")
        .at(-1)?.routeId,
    ).toBe("/products/static-stabilizer/$slug");
  });

  it("matches every URL listed in public/sitemap.xml and public/sitemap.html", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const sitemapXml = fs.readFileSync(path.resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    const sitemapHtml = fs.readFileSync(path.resolve(process.cwd(), "public/sitemap.html"), "utf8");
    const robotsTxt = fs.readFileSync(path.resolve(process.cwd(), "public/robots.txt"), "utf8");

    const xmlPaths = [
      ...sitemapXml.matchAll(/<loc>https:\/\/www\.powerforceindia\.com([^<]+)<\/loc>/g),
    ].map((m) => m[1] ?? "");
    const htmlPaths = [...sitemapHtml.matchAll(/<a href="([^"]+)">/g)].map((m) => m[1] ?? "");

    expect(xmlPaths.length).toBeGreaterThan(150);
    expect(new Set(xmlPaths).size).toBe(xmlPaths.length);
    expect(new Set(htmlPaths)).toEqual(new Set(xmlPaths));
    expect(robotsTxt).toContain("Sitemap: https://www.powerforceindia.com/sitemap.xml");

    for (const p of xmlPaths) {
      expect(router.matchRoutes(p).at(-1)?.routeId, `Broken sitemap route: ${p}`).not.toBe(
        rootRouteId,
      );
    }
  });
});
