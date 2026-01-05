import { MetadataRoute } from "next";
import { defaultSEO } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = defaultSEO.url || "https://qrproplus.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
