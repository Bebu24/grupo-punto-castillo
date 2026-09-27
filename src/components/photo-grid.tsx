import Image from "next/image";
import type { Photo } from "@/content/services";

export function PhotoGrid({ photos }: { photos: Photo[] }) {
  const lastWide = (photos.length - 1) % 2 === 1;
  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3">
      {photos.map((photo, i) => {
        const wide = i === 0 || (lastWide && i === photos.length - 1);
        return (
          <div
            key={photo.src.src}
            className={`relative overflow-hidden bg-concrete ${wide ? "col-span-2 aspect-[16/10]" : "aspect-[4/3]"}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={wide ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 27vw, 50vw"}
              className="object-cover"
              style={photo.position ? { objectPosition: photo.position } : undefined}
            />
          </div>
        );
      })}
    </div>
  );
}
