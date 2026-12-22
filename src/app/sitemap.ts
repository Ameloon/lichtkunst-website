import type { MetadataRoute } from "next";

const BASE = "https://lichtkunst-festival-heidenheim.de";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE}/programm`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${BASE}/tickets`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/impressionen`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/mitmachen`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/kontakt`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE}/impressum`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}

export const dynamic = "force-static";
