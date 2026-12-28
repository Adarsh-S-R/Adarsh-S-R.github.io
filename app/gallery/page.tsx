import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { eventPhotos, photoUrl, portrait } from "@/lib/photos";
import { site } from "@/lib/site";
import { galleryGraph } from "@/lib/structuredData";

const title = "Photos of Adarsh SR, Security Consultant and TRIADA Founder";
const description =
  "Photos of Adarsh SR, security consultant and founder of TRIADA, at VULNCON, TRIADA CTF, Seasides Goa and other security events in India.";
const image = { url: photoUrl(portrait), width: portrait.width, height: portrait.height, alt: portrait.alt };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/gallery/" },
  openGraph: {
    type: "website",
    url: "/gallery/",
    siteName: site.name,
    title,
    description,
    images: [image],
    locale: "en_IN",
  },
  twitter: { card: "summary", creator: "@adarsh_sr_", title, description, images: [image] },
};

export default function Gallery() {
  return (
    <>
      <JsonLd data={galleryGraph} />
      <div className="grid items-end gap-x-16 gap-y-10 pt-8 md:grid-cols-2">
        <div className="flex flex-col gap-5">
          <h1 className="display">Photos of Adarsh SR</h1>
          <p className="max-w-[44ch] text-lg/[1.55] text-soft">
            At the CTFs I play and run, and the conferences I help organise.
          </p>
        </div>
        <figure className="flex flex-col gap-3">
          <Photo
            photo={portrait}
            sizes="(min-width: 768px) 528px, calc(100vw - 56px)"
            priority
            className="h-auto w-full"
          />
          <figcaption className="text-base text-muted">{portrait.caption}</figcaption>
        </figure>
      </div>
      <div className="grid items-start gap-x-12 gap-y-16 pt-20 md:grid-cols-2">
        {eventPhotos.map((photo) => (
          <figure key={photo.file} className="flex flex-col gap-3">
            <Photo
              photo={photo}
              sizes="(min-width: 768px) 536px, calc(100vw - 56px)"
              className="h-auto w-full"
            />
            <figcaption className="text-base text-muted">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
