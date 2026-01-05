import { MetadataRoute } from "next";
import { defaultSEO } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = defaultSEO.url || "https://qrproplus.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
