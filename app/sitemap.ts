import type { MetadataRoute } from "next";
import { publicRoutes, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => {
    const isPrimary = route === "/" || route === "/pricing/";
    const isGrowthHub = route === "/readiness/" || route === "/ai-info/";
    return {
      url: `${site.origin}${route}`,
      changeFrequency: isPrimary || isGrowthHub ? "weekly" : "monthly",
      priority: route === "/" ? 1 : route === "/pricing/" ? 0.9 : isGrowthHub ? 0.85 : 0.7,
    };
  });
}
