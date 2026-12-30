import { photoSources, photoUrl, type Photo as PhotoData } from "@/lib/photos";

type Props = { photo: PhotoData; sizes: string; priority?: boolean; className?: string };

/** WebP for browsers, with a full-size JPEG as the image that search engines index. */
export function Photo({ photo, sizes, priority = false, className = "" }: Props) {
  return (
    <picture className="flex-none">
      <source type="image/webp" srcSet={photoSources(photo)} sizes={sizes} />
      <img
        src={photoUrl(photo)}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
