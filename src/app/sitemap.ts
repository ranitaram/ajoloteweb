import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

const siteUrl = site.siteUrl.replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}`,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
