import type { NextConfig } from "next";

/**
 * Langue par défaut : français.
 * La racine « / » redirige vers la dernière langue choisie (cookie posé par
 * le sélecteur FR/EN), sinon vers /fr.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "cookie", key: "fs_locale", value: "en" }],
        destination: "/en",
        permanent: false,
      },
      { source: "/", destination: "/fr", permanent: false },
      // Le CV n'est plus en ligne (décembre 2026) : ses anciennes adresses mènent à À propos.
      { source: "/fr/cv", destination: "/fr/a-propos", permanent: true },
      { source: "/en/resume", destination: "/en/about", permanent: true },
      { source: "/fr/cv-pdf", destination: "/fr/a-propos", permanent: true },
      { source: "/en/cv-pdf", destination: "/en/about", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Politique minimale, sans risque pour les scripts de Next.js :
          // aucun site ne peut afficher le portfolio en iframe, pas de plugins, pas de <base> injecté.
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
