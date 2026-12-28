import type { MetadataRoute } from "next";
import { eventPhotos, photoUrl, portrait } from "@/lib/photos";
import { absolute } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date().toISOString().slice(0, 10);
  return [
    { url: absolute("/"), lastModified, images: [absolute(photoUrl(portrait))] },
    {
      url: absolute("/gallery/"),
      lastModified,
      images: [portrait, ...eventPhotos].map((photo) => absolute(photoUrl(photo))),
    },
  ];
}
