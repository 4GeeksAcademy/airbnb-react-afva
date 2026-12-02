import Image from "next/image";
import Link from "next/link";
import type { Accommodation } from "@/types/accommodation";

interface AccommodationCardProps {
  accommodation: Accommodation;
}

export const AccommodationCard = ({ accommodation }: AccommodationCardProps) => {
  const image = accommodation.images[0];
  const price = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  }).format(accommodation.pricePerNight);

  return (
    <article className="min-w-0">
      <Link
        href={`/rooms/${encodeURIComponent(accommodation.id)}`}
        className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 25vw, 85vw"
            className="object-cover"
          />
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground">{accommodation.title}</h3>
            <p className="text-sm text-neutral-600">{accommodation.location}</p>
          </div>
          <span className="shrink-0 text-sm" aria-label={`Valoración: ${accommodation.rating} sobre 5`}>
            <span aria-hidden="true">★ </span>{accommodation.rating.toFixed(1)}
          </span>
        </div>
        <p className="mt-2 text-sm"><span className="font-semibold">{price}</span> por noche</p>
      </Link>
    </article>
  );
};