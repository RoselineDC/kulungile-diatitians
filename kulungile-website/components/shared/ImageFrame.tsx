import Image, { type StaticImageData } from "next/image";

/** Rounded photo with an offset brand-green block behind it. */
export default function ImageFrame({
  src,
  alt,
  priority = false,
  aspect = "aspect-[4/5]",
  offset = "right",
  sizes = "(min-width: 1024px) 560px, (min-width: 640px) 448px, 90vw",
}: {
  src: StaticImageData | string;
  alt: string;
  priority?: boolean;
  aspect?: string;
  offset?: "left" | "right";
  sizes?: string;
}) {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        aria-hidden="true"
        className={`absolute -bottom-4 h-full w-full rounded-3xl bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b] sm:-bottom-5 ${
          offset === "right" ? "-right-4 sm:-right-5" : "-left-4 sm:-left-5"
        }`}
      />
      <div className={`relative ${aspect} w-full overflow-hidden rounded-3xl bg-mist`}>
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}