import type { Accommodation } from "@/types/accommodation";

export const sortAccommodations = (accommodations: Accommodation[], sortOrder: "asc" | "desc") =>
  [...accommodations].sort((first, second) => sortOrder === "asc" ? first.pricePerNight - second.pricePerNight : second.pricePerNight - first.pricePerNight);