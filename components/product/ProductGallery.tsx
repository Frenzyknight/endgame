"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductPhoto } from "@/lib/store";
import { cn } from "@/lib/cn";

export function ProductGallery({ photos }: { photos: ProductPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevPhotos, setPrevPhotos] = useState(photos);

  // Reset to the first photo when the kit (and thus photo set) changes.
  // Adjusting state during render is the idiomatic alternative to an effect.
  if (photos !== prevPhotos) {
    setPrevPhotos(photos);
    setActiveIndex(0);
  }

  const active = photos[activeIndex] ?? photos[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[3/4] w-full overflow-hidden border-2 border-ink bg-paper shadow-hard-md lg:border-4 lg:shadow-hard-lg">
        <Image
          key={active.src}
          src={active.src}
          alt={active.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-all duration-300 ease-out lg:grayscale lg:hover:grayscale-0"
        />
        {/* Geometric corner accent */}
        <span className="absolute right-4 top-4 h-8 w-8 rounded-full border-2 border-ink bg-yellow" />
      </div>

      <div
        className="no-scrollbar flex gap-3 overflow-x-auto pb-1"
        aria-label="Product photos"
      >
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View product photo ${index + 1}`}
            aria-current={index === activeIndex}
            className={cn(
              "press relative h-20 w-16 shrink-0 overflow-hidden border-2 border-ink bg-paper sm:h-24 sm:w-20",
              index === activeIndex
                ? "shadow-hard ring-2 ring-red ring-offset-2 ring-offset-background"
                : "shadow-hard-sm opacity-80 hover:opacity-100",
            )}
          >
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="80px"
              className={cn(
                "object-cover",
                index === activeIndex ? "grayscale-0" : "grayscale",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
