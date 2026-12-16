import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/business";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Googlebot may crawl every public route, while private server paths
        // and the local all-pages preview remain out of search results.
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/preview.html"],
      },
      {
        // The same policy applies to other legitimate search crawlers.
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/preview.html"],
      },
    ],
    ...(siteUrl
      ? { sitemap: siteUrl.replace(/\/$/, "") + "/sitemap.xml" }
      : {}),
  };
}
