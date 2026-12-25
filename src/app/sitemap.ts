import type { MetadataRoute } from "next";
import { nav, site } from "@/config/site";
import { products } from "@/data/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), "/privacy", ...products.map((p) => `/products/${p.slug}`)].map((path) => ({ url: `${site.url}${path}/` }));
}
