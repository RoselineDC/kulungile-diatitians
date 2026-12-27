import Image from "next/image";
import type { Photo } from "./eventsData";

// Photos keep their own proportions: nothing is cropped and there are no empty bands.
export default function EventPhoto({ photo, priority }: { photo: Photo; priority?: boolean }) {
  const { src, alt, caption } = photo;

  return (
    <figure>
      {!src ? (
        // No image yet: keep a placeholder box.
        <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#e6ede1] p-6 text-center text-sm">
          Photo to come: {alt}
        </div>
      ) : typeof src === "string" ? (
        // A path string has no known size, so this one needs a fixed box.
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e6ede1]">
          <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
        </div>
      ) : (
        // Static import: Next.js knows the real size, so the box fits the photo exactly.
        <Image
          src={src}
          alt={alt}
          priority={priority}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full"
        />
      )}
      {src && caption && <figcaption className="mt-2 text-sm">{caption}</figcaption>}
    </figure>
  );
}