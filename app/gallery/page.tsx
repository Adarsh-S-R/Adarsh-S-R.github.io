import type { Metadata } from "next";
import { BackLink } from "@/components/BackLink";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { galleryRows, photoUrl, portrait, type Photo as PhotoData } from "@/lib/photos";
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

/** Photos in a row share one height: each takes width in proportion to its shape, so nothing is cropped. */
function Row({ photos, first }: { photos: readonly PhotoData[]; first: boolean }) {
  const total = photos.reduce((sum, { width, height }) => sum + width / height, 0);
  return (
    <div className="flex gap-6 max-sm:flex-col max-sm:gap-10">
      {photos.map((photo) => {
        const ratio = photo.width / photo.height;
        const share = Math.round((ratio / total) * 100);
        return (
          <figure key={photo.file} style={{ flexGrow: ratio }} className="flex min-w-0 flex-col gap-3 sm:basis-0">
            <Photo
              photo={photo}
              sizes={`(min-width: 1720px) ${Math.round(14.24 * share)}px, (min-width: 640px) ${share}vw, calc(100vw - 56px)`}
              priority={first}
              className="h-auto w-full"
            />
            {photo.caption && <figcaption className="text-base text-muted">{photo.caption}</figcaption>}
          </figure>
        );
      })}
    </div>
  );
}

export default function Gallery() {
  return (
    <>
      <JsonLd data={galleryGraph} />
      <div className="flex flex-col gap-5 pt-8">
        <BackLink href="/">Back to home</BackLink>
        <h1 className="display">Photos of Adarsh SR</h1>
        <p className="max-w-[44ch] text-lg/[1.55] text-soft">
          Security conferences, CTF competitions and community events.
        </p>
      </div>
      <div className="flex flex-col gap-10 pt-14">
        {galleryRows.map((photos, i) => (
          <Row key={photos[0]?.file} photos={photos} first={i === 0} />
        ))}
      </div>
    </>
  );
}
