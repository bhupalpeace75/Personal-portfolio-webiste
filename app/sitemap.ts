import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/business";
import { services } from "@/lib/services";
import { getPosts } from "@/lib/posts";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const base = siteUrl.replace(/\/$/, "");
  const staticPages = ["", "/services", "/about", "/blog", "/contact"];
  const servicePages = services.map((service) => `/services/${service.slug}`);
  const publishedPosts = getPosts().filter((post) => post.status === "published");
  return [
    ...staticPages.map((path) => ({ url: base + path })),
    ...servicePages.map((path) => ({ url: base + path })),
    ...publishedPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(`${post.date}T00:00:00.000Z`),
    })),
  ];
}
