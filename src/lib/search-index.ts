import { productCategories, productSlug } from "../components/site";
import { comtechVariants } from "../routes/products.comtech.$slug";
import { eatonProducts } from "../routes/products.eaton.index";
import { hitachiProducts } from "../routes/products.hitachi.index";
import { inverterProducts } from "../routes/products.inverter.index";
import { luminousProducts } from "../routes/products.luminous.index";
import { apcProducts } from "../routes/products.schneider.index";
import { servoStabilizerProducts } from "../routes/products.servo-stabilizer.index";
import { smfProducts } from "../routes/products.smf.index";
import { solarBatteryProducts } from "../routes/products.solar-battery.index";
import { staticStabilizerProducts } from "../routes/products.static-stabilizer.index";
import { twoVoltVrlaProducts } from "../routes/products.two-volt-vrla.index";
import { ultraIsolationProducts } from "../routes/products.ultra-isolation-transformers.index";
import { vertivProducts } from "../routes/products.vertiv.index";

export interface SearchResultItem {
  label: string;
  subtitle?: string | undefined;
  to: string;
  searchText: string;
}

function buildSearchIndex(): SearchResultItem[] {
  const seen = new Set<string>();
  const items: SearchResultItem[] = [];

  const add = (label: string, to: string, subtitle?: string, extra = "") => {
    if (seen.has(to)) return;
    seen.add(to);
    items.push({
      label,
      subtitle,
      to,
      searchText: `${label} ${subtitle ?? ""} ${extra} ${to}`.toLowerCase(),
    });
  };

  for (const cat of productCategories) {
    add(cat.name, `/products/${cat.slug}`, "Category", cat.description);
    for (const item of cat.items) {
      add(item, `/products/${productSlug(item)}`, cat.name);
    }
  }

  for (const v of comtechVariants) {
    add(v.name, `/products/comtech/${v.slug}`, `Comtech • ${v.capacity}`, v.slug);
  }

  for (const p of hitachiProducts) {
    add(p.name, `/products/hitachi/${p.slug}`, `Hitachi • ${p.capacity}`, p.slug);
    for (const v of p.variants) {
      add(v.name, `/products/hitachi/${v.slug}`, `Hitachi • ${v.capacity}`, `${p.name} ${v.slug}`);
    }
  }

  for (const p of apcProducts) {
    add(p.name, `/products/schneider/${p.slug}`, `Schneider Electric • ${p.capacity}`, p.slug);
    for (const v of p.variants ?? []) {
      add(
        v.partNumber ? `${v.name} (${v.partNumber})` : v.name,
        `/products/schneider/${v.slug}`,
        `Schneider Electric • ${v.capacity}`,
        `${p.name} ${v.partNumber ?? ""} ${v.slug}`,
      );
    }
  }

  for (const p of vertivProducts) {
    const extra = Array.isArray(p.variants) ? p.variants.join(" ") : "";
    add(p.name, `/products/vertiv/${p.slug}`, `Vertiv • ${p.capacity}`, `${p.slug} ${extra}`);
  }

  for (const p of eatonProducts) {
    add(p.name, `/products/eaton/${p.slug}`, `Eaton • ${p.capacity}`, p.slug);
  }

  for (const p of luminousProducts) {
    add(p.name, `/products/luminous/${p.slug}`, `Luminous • ${p.capacity}`, p.slug);
  }

  for (const p of smfProducts) {
    add(p.name, `/products/smf/${p.slug}`, `SMF Battery • ${p.capacity}`, p.slug);
    for (const v of p.variants) {
      add(v.name, `/products/smf/${v.slug}`, `SMF Battery • ${v.capacity}`, `${p.name} ${v.slug}`);
    }
  }

  for (const p of solarBatteryProducts) {
    add(p.name, `/products/solar-battery/${p.slug}`, `Solar Battery • ${p.capacity}`, p.slug);
  }

  for (const p of inverterProducts) {
    add(p.name, `/products/inverter/${p.slug}`, `Inverter Battery • ${p.capacity}`, p.slug);
  }

  for (const p of twoVoltVrlaProducts) {
    add(p.name, `/products/two-volt-vrla/${p.slug}`, `2V VRLA • ${p.capacity}`, p.slug);
  }

  for (const p of servoStabilizerProducts) {
    add(p.name, `/products/servo-stabilizer/${p.slug}`, `Servo Stabilizer • ${p.capacity}`, p.slug);
    for (const v of p.variants ?? []) {
      add(
        v.name,
        `/products/servo-stabilizer/${v.slug}`,
        `Servo Stabilizer • ${v.capacity}`,
        `${p.name} ${v.slug}`,
      );
    }
  }

  for (const p of staticStabilizerProducts) {
    add(
      p.name,
      `/products/static-stabilizer/${p.slug}`,
      `Static Stabilizer • ${p.capacity}`,
      p.slug,
    );
  }

  for (const p of ultraIsolationProducts) {
    add(
      p.name,
      `/products/ultra-isolation-transformers/${p.slug}`,
      `Isolation Transformer • ${p.capacity}`,
      p.slug,
    );
  }

  return items;
}

export const allSearchItems = buildSearchIndex();
