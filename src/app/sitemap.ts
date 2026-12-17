import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { allPaths, resolve } from "@/lib/router";
import { isNoindexPage, pathFor } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths().flatMap(({ locale, path }) => {
    const resolved = resolve(locale, path)!;
    if (isNoindexPage(resolved)) return []; // noindex : hors sitemap
    const isHome = resolved.kind === "page" && resolved.key === "home";
    return {
      url: `${site.url}${pathFor(resolved, locale)}`,
      lastModified: site.updated,
      changeFrequency: "monthly",
      priority: isHome ? 1 : resolved.kind === "case" ? 0.8 : 0.6,
      alternates: {
        languages: {
          "fr-CH": `${site.url}${pathFor(resolved, "fr")}`,
          en: `${site.url}${pathFor(resolved, "en")}`,
          "x-default": `${site.url}${pathFor(resolved, "fr")}`,
        },
      },
    } satisfies MetadataRoute.Sitemap[number];
  });
}
