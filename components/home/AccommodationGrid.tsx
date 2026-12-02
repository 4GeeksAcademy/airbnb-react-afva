import { AccommodationCard } from "@/components/accommodation/AccommodationCard";
import type { Accommodation } from "@/types/accommodation";

interface AccommodationGridProps {
  accommodations: Accommodation[];
}

export const AccommodationGrid = ({ accommodations }: AccommodationGridProps) => {
  if (accommodations.length === 0) {
    return <p role="status" className="py-16 text-center text-neutral-600">No encontramos alojamientos para esta búsqueda.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
      {accommodations.map((accommodation) => <AccommodationCard key={accommodation.id} accommodation={accommodation} />)}
    </div>
  );
};