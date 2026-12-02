import Image from "next/image";
import { useState } from "react";
import type { AccommodationImage } from "@/types/accommodation";
import { nextImageIndex } from "./controls";

interface RoomGalleryProps {
  images: [AccommodationImage, ...AccommodationImage[]];
}

export const RoomGallery = ({ images }: RoomGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const image = images[activeIndex];

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100 md:aspect-[2/1]">
      <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 1280px, 100vw" className="object-cover" priority />
      <button type="button" aria-label="Imagen anterior" onClick={() => setActiveIndex((index) => nextImageIndex(index, -1, images.length))} className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow focus-visible:outline-2 focus-visible:outline-accent">‹</button>
      <button type="button" aria-label="Imagen siguiente" onClick={() => setActiveIndex((index) => nextImageIndex(index, 1, images.length))} className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow focus-visible:outline-2 focus-visible:outline-accent">›</button>
      <span className="absolute bottom-4 right-4 rounded bg-neutral-900/80 px-2 py-1 text-xs text-white" aria-live="polite">{activeIndex + 1} / {images.length}</span>
    </div>
  );
};