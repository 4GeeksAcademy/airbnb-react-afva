"use client";

import { useEffect, useState } from "react";
import { LoadingState } from "@/components/ui/LoadingState";
import type { Accommodation, Category } from "@/types/accommodation";
import { AccommodationGrid } from "./AccommodationGrid";
import { CategoryFilterBar } from "./CategoryFilterBar";
import { HomeHeader } from "./HomeHeader";
import { filterAccommodations } from "./filterAccommodations";

interface HomeContentProps {
  accommodations: Accommodation[];
  categories: Category[];
}

export const HomeContent = ({ accommodations, categories }: HomeContentProps) => {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const filtered = filterAccommodations(accommodations, query, categoryId);

  return (
    <>
      <HomeHeader query={query} onQueryChange={setQuery} />
      <main className="mx-auto w-full max-w-[1480px] px-5 pb-16 md:px-10">
        <div className="border-b border-neutral-100 py-5"><CategoryFilterBar categories={categories} selectedId={categoryId} onSelect={setCategoryId} /></div>
        <div className="mb-6 mt-9 flex items-end justify-between gap-4">
          <div><p className="mb-1 text-xs font-semibold uppercase text-accent">Encuentra tu lugar</p><h1 className="text-2xl font-semibold md:text-3xl">Alojamientos para descubrir</h1></div>
        </div>
        {isLoading ? <LoadingState label="Cargando alojamientos" /> : <AccommodationGrid accommodations={filtered} />}
      </main>
    </>
  );
};