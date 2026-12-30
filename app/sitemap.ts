import type { MetadataRoute } from "next";
import { eventPhotos, photoUrl, portrait } from "@/lib/photos";
import { absolute, cve, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = site.updated;
  return [
    { url: absolute("/"), lastModified, images: [absolute(photoUrl(portrait))] },
    { url: absolute(cve.page), lastModified },
    {
      url: absolute("/gallery/"),
      lastModified,
      images: [portrait, ...eventPhotos].map((photo) => absolute(photoUrl(photo))),
    },
  ];
}
