import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionaries";
import { legal } from "@/content/legal";
import { getProject } from "@/content/projects";
import { profile } from "@/content/profile";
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
    return { title: `${c.title}, ${t.meta.caseSuffix}`, description: c.seoDescription ?? c.summary };
  }
  const key: RouteKey = resolved.key;
  switch (key) {
    case "home":
    case "work":
    case "about":
    case "expertise":
    case "playground":
    case "contact":
      return t.seo[key];
    default:
      return { title: legal[key][locale].title, description: legal[key][locale].description };
  }
}

/** Pages sans intérêt dans les résultats de recherche : les pages légales (utiles aux visiteurs). */
export function isNoindexPage(resolved: Resolved): boolean {
  return resolved.kind === "page" && (resolved.key === "legal" || resolved.key === "privacy" || resolved.key === "accessibility");
}

export function buildMetadata(resolved: Resolved, locale: Locale): Metadata {
  const { title, description } = titleAndDescription(resolved, locale);
  const path = pathFor(resolved, locale);
  const isHome = resolved.kind === "page" && resolved.key === "home";
  const noindex = isNoindexPage(resolved);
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
      locale: locale === "fr" ? "fr_CH" : "en_GB",
      alternateLocale: locale === "fr" ? ["en_GB"] : ["fr_CH"],
      images: [{ url: ogImage, width: 1200, height: 630, alt: resolved.kind === "case" ? title : getDictionary(locale).meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/** Adresse inconnue : la 404 bilingue (la langue n'est pas transmise à not-found). */
export const notFoundMetadata: Metadata = {
  title: "404 — Page introuvable / Page not found",
  robots: { index: false, follow: true },
};

/** Données structurées schema.org (Person + WebSite), injectées sur l'accueil. */
export function personJsonLd(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        url: site.url,
        image: `${site.url}${site.portrait.src}`,
        jobTitle: t.meta.jobTitle,
        email: `mailto:${site.email}`,
        address: { "@type": "PostalAddress", addressRegion: "Vaud", addressCountry: "CH" },
        knowsAbout: ["UX Design", "UI Design", "Web Design", "SEO", "Google Ads", "Google Analytics 4", "Python", "C", "Next.js"],
        // Le bachelor (sans école ni dates) et les quatre certifications Google
        hasCredential: [
          { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: profile.degree.name },
          ...profile.certifications.items.map((c) => ({
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "certification",
            name: `${c.name} Certification`,
            recognizedBy: { "@type": "Organization", name: profile.certifications.issuer },
          })),
        ],
        knowsLanguage: ["fr", "en"],
        worksFor: { "@type": "Organization", name: "NextLine", url: site.nextline },
        // Profils de la même personne (LinkedIn, GitHub) : aident Google à relier les comptes.
        sameAs: [site.social.linkedin, site.social.github].filter(Boolean),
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
    description: c.seoDescription ?? c.summary,
    dateCreated: p.year,
    inLanguage: locale === "fr" ? "fr-CH" : "en",
    author: { "@id": `${site.url}/#person` },
    url: `${site.url}${href(locale, "work", slug)}`,
    ...(p.status === "concept" ? { creativeWorkStatus: "Concept" } : {}),
  };
}
