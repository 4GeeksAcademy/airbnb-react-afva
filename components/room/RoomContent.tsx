"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LoadingState } from "@/components/ui/LoadingState";
import type { RoomDetail } from "@/types/room-detail";
import { AmenitiesList } from "./AmenitiesList";
import { HostInformation } from "./HostInformation";
import { ReservationCard } from "./ReservationCard";
import { RoomGallery } from "./RoomGallery";

interface RoomContentProps {
  accommodation: RoomDetail;
}

export const RoomContent = ({ accommodation }: RoomContentProps) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <header className="border-b border-neutral-100 px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4">
          <Link href="/" className="text-xl font-bold text-accent">estancias<span aria-hidden="true">.</span></Link>
          <Link href="/catalog" className="text-sm font-medium hover:text-accent">← Volver al catálogo</Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1280px] px-5 pb-16 md:px-10">
        {isLoading ? <LoadingState label="Cargando alojamiento" /> : (
          <>
            <div className="py-7"><h1 className="text-2xl font-semibold md:text-3xl">{accommodation.title}</h1><p className="mt-2 text-sm text-neutral-600">★ {accommodation.rating.toFixed(1)} · {accommodation.reviewCount} reseñas · {accommodation.location}</p></div>
            <RoomGallery images={accommodation.images} />
            <div className="grid gap-8 pt-7 md:grid-cols-[minmax(0,1fr)_minmax(260px,360px)] md:gap-12">
              <div><h2 className="text-xl font-semibold">Alojamiento en {accommodation.location}</h2><p className="mt-2 text-sm text-neutral-600">Hasta {accommodation.guestCapacity} huéspedes</p><HostInformation host={accommodation.host} /><p className="border-b border-neutral-200 py-7 leading-7 text-neutral-700">{accommodation.description}</p><AmenitiesList amenities={accommodation.amenities} /></div>
              <ReservationCard pricePerNight={accommodation.pricePerNight} guestCapacity={accommodation.guestCapacity} />
            </div>
          </>
        )}
      </main>
    </>
  );
};