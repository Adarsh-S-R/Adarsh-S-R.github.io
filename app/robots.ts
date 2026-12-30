import type { MetadataRoute } from "next";
import { absolute } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // KeylineAD is deployed from its own repository, but crawlers only read robots.txt at the root of the domain.
    sitemap: [absolute("/sitemap.xml"), absolute("/keylinead-web/sitemap.xml")],
  };
}
