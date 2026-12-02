import type { Accommodation } from "@/types/accommodation";

const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export const filterAccommodations = (accommodations: Accommodation[], query: string, categoryId: string | null) => {
  const search = normalize(query);
  return accommodations.filter((accommodation) => {
    const matchesQuery = normalize(`${accommodation.title} ${accommodation.location}`).includes(search);
    return matchesQuery && (categoryId === null || accommodation.categoryIds.includes(categoryId));
  });
};