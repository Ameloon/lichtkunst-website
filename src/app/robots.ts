import type { MetadataRoute } from "next";

const BASE = "https://lichtkunst-festival-heidenheim.de";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}

export const dynamic = "force-static";
