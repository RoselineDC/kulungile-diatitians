import Image from "next/image";
import type { Photo } from "./eventsData";

// Full width, fixed height. The photo is cropped top and bottom to fit.
export default function EventPhoto({
  photo,
  priority,
  sizes = "(min-width: 768px) 50vw, 100vw",
  height = "h-[22rem] md:h-[24rem]", // change these to make the photo shorter or taller
  focus = "object-[center_30%]", // which part to keep: object-top, object-center, object-[center_30%]
}: {
  photo: Photo;
  priority?: boolean;
  sizes?: string;
  height?: string;
  focus?: string;
}) {
  const { src, alt, caption } = photo;

  return (
    <figure>
      <div className={`relative w-full overflow-hidden bg-[#e6ede1] ${height}`}>
        {src ? (
          <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={`object-cover ${focus}`} />
        ) : (
          <p className="flex h-full items-center justify-center p-6 text-center text-sm">Photo to come: {alt}</p>
        )}
      </div>
      {src && caption && <figcaption className="mt-2 text-sm">{caption}</figcaption>}
    </figure>
  );
}