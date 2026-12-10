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
        ],
      },
    ];
  },
};

export default nextConfig;
