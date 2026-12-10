import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionaries";
import { legal } from "@/content/legal";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";
import { locales, type Locale } from "./i18n";
import type { Resolved } from "./router";
import { href, type RouteKey } from "./routes";

/** URL relative de la même page dans une langue donnée. */
export function pathFor(resolved: Resolved, locale: Locale): string {
  return resolved.kind === "case" ? href(locale, "work", resolved.slug) : href(locale, resolved.key);
}

function titleAndDescription(resolved: Resolved, locale: Locale): { title: string; description: string } {
  const t = getDictionary(locale);
  if (resolved.kind === "case") {
    const c = getProject(resolved.slug)!.content[locale];
    return { title: `${c.title}, ${t.meta.caseSuffix}`, description: c.summary };
  }
  const key: RouteKey = resolved.key;
  switch (key) {
    case "home":
    case "work":
    case "about":
    case "expertise":
    case "playground":
    case "cv":
    case "contact":
      return t.seo[key];
    default:
      return { title: legal[key][locale].title, description: legal[key][locale].sections[0]?.body[0] ?? legal[key][locale].title };
  }
}

/** Pages légales : utiles aux visiteurs, sans intérêt dans les résultats de recherche. */
export function isLegalPage(resolved: Resolved): boolean {
  return resolved.kind === "page" && (resolved.key === "legal" || resolved.key === "privacy" || resolved.key === "accessibility");
}

export function buildMetadata(resolved: Resolved, locale: Locale): Metadata {
  const { title, description } = titleAndDescription(resolved, locale);
  const path = pathFor(resolved, locale);
  const isHome = resolved.kind === "page" && resolved.key === "home";
  const isLegal = isLegalPage(resolved);
  const ogImage = resolved.kind === "case" ? `/og/${resolved.slug}.png` : "/og.png";
  return {
    title: isHome ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l === "fr" ? "fr-CH" : "en", pathFor(resolved, l)])),
        "x-default": pathFor(resolved, "fr"),
      },
    },
    openGraph: {
      type: resolved.kind === "case" ? "article" : "website",
      url: path,
      siteName: site.name,
      title,
      description,
      locale: locale === "fr" ? "fr_CH" : "en_US",
      alternateLocale: locale === "fr" ? ["en_US"] : ["fr_CH"],
      images: [{ url: ogImage, width: 1200, height: 630, alt: resolved.kind === "case" ? title : getDictionary(locale).meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    robots: isLegal ? { index: false, follow: true } : undefined,
  };
}

/** Données structurées schema.org (Person + WebSite), injectées sur l'accueil. */
export function personJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        url: site.url,
        image: `${site.url}${site.portrait.src}`,
        jobTitle: locale === "fr" ? "Digital Designer & Creative Developer" : "Digital Designer & Creative Developer",
        email: `mailto:${site.email}`,
        address: { "@type": "PostalAddress", addressRegion: "Vaud", addressCountry: "CH" },
        alumniOf: [{ "@type": "EducationalOrganization", name: "FIM CCI — Saint-Lô Campus 2" }],
        knowsAbout: ["UX Design", "UI Design", "Web Design", "SEO", "Python", "C", "Next.js"],
        knowsLanguage: ["fr", "en"],
        worksFor: { "@type": "Organization", name: "NextLine", url: site.nextline },
        sameAs: [site.nextline, site.social.linkedin, site.social.github].filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: ["fr-CH", "en"],
        publisher: { "@id": `${site.url}/#person` },
      },
    ],
  };
}

export function projectJsonLd(slug: string, locale: Locale) {
  const p = getProject(slug)!;
  const c = p.content[locale];
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: c.title,
    description: c.summary,
    dateCreated: p.year,
    inLanguage: locale === "fr" ? "fr-CH" : "en",
    author: { "@id": `${site.url}/#person` },
    url: `${site.url}${href(locale, "work", slug)}`,
    ...(p.status === "concept" ? { creativeWorkStatus: "Concept" } : {}),
  };
}
