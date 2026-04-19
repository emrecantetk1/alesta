import { MetadataRoute } from "next";
import { rooms } from "@/data/rooms";

const BASE_URL = "https://alestaotel.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/odalar",
    "/bozcaada",
    "/galeri",
    "/iletisim",
  ];

  const locales = ["tr", "en"] as const;

  const entries: MetadataRoute.Sitemap = [];

  for (const page of staticPages) {
    const trUrl = `${BASE_URL}${page}`;
    const enUrl = `${BASE_URL}/en${page}`;

    entries.push({
      url: trUrl,
      lastModified: new Date(),
      changeFrequency: page === "" ? "weekly" : "monthly",
      priority: page === "" ? 1.0 : 0.8,
      alternates: {
        languages: { tr: trUrl, en: enUrl },
      },
    });

    entries.push({
      url: enUrl,
      lastModified: new Date(),
      changeFrequency: page === "" ? "weekly" : "monthly",
      priority: page === "" ? 0.9 : 0.7,
      alternates: {
        languages: { tr: trUrl, en: enUrl },
      },
    });
  }

  for (const room of rooms) {
    const trUrl = `${BASE_URL}/odalar/${room.slug}`;
    const enUrl = `${BASE_URL}/en/odalar/${room.slug}`;

    entries.push({
      url: trUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: { tr: trUrl, en: enUrl },
      },
    });

    entries.push({
      url: enUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: {
        languages: { tr: trUrl, en: enUrl },
      },
    });
  }

  return entries;
}
