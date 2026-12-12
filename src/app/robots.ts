import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

const siteUrl = site.siteUrl.replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
