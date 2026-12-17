import type { MetadataRoute } from "next";
import { sitePages } from "@/lib/pages";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = sitePages.filter((page) => !page.external).map((page) => page.href);

  return [...paths, "/privacy"].map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
  }));
}
