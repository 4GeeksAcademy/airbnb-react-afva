import type { Amenity } from "@/types/accommodation";

interface AmenitiesListProps {
  amenities: Amenity[];
}

const icons: Record<string, string> = { wifi: "⌁", cocina: "♨" };

export const AmenitiesList = ({ amenities }: AmenitiesListProps) => (
  <section className="border-b border-neutral-200 py-7">
    <h2 className="mb-5 text-xl font-semibold">Servicios</h2>
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {amenities.map((amenity) => <li key={amenity.id} className="flex items-center gap-3"><span aria-hidden="true" className="w-6 text-center text-xl">{icons[amenity.id] ?? "◇"}</span>{amenity.label}</li>)}
    </ul>
  </section>
);