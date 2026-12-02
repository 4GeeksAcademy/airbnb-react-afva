"use client";

import Link from "next/link";
import { useState } from "react";
import { AccommodationCard } from "@/components/accommodation/AccommodationCard";
import type { Accommodation } from "@/types/accommodation";
import { MapPlaceholder } from "./MapPlaceholder";
import { PriceSortControl } from "./PriceSortControl";
import { sortAccommodations } from "./sortAccommodations";

interface CatalogContentProps {
  accommodations: Accommodation[];
}

export const CatalogContent = ({ accommodations }: CatalogContentProps) => {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const sorted = sortAccommodations(accommodations, sortOrder);

  return (
    <>
      <header className="border-b border-neutral-100 px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-4">
          <Link href="/" className="text-xl font-bold text-accent">estancias<span aria-hidden="true">.</span></Link>
          <Link href="/" className="text-sm font-medium hover:text-accent">Volver al inicio</Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1480px] px-5 pb-16 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 py-8">
          <div><p className="mb-1 text-xs font-semibold uppercase text-accent">Encuentra tu lugar</p><h1 className="text-2xl font-semibold md:text-3xl">Todos los alojamientos</h1><p className="mt-2 text-sm text-neutral-600">{sorted.length} alojamientos</p></div>
          <PriceSortControl value={sortOrder} onChange={setSortOrder} />
        </div>
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="grid grid-cols-2 content-start gap-x-4 gap-y-8 lg:grid-cols-3">
            {sorted.map((accommodation) => <AccommodationCard key={accommodation.id} accommodation={accommodation} />)}
          </div>
          <MapPlaceholder />
        </div>
      </main>
    </>
  );
};