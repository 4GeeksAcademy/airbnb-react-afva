import type { Accommodation, Amenity } from "@/types/accommodation";

const amenities: Amenity[] = [
  { id: "wifi", label: "Wifi" },
  { id: "cocina", label: "Cocina" },
];

type AccommodationSeed = [
  id: string,
  title: string,
  location: string,
  categoryId: string,
  pricePerNight: number,
  rating: number,
  guestCapacity: number,
  hostName: string,
];

const accommodationSeeds: AccommodationSeed[] = [
  ["costa-01", "Casa junto al mar", "Cádiz", "playa", 120, 4.9, 4, "Lucía"],
  ["costa-02", "Apartamento frente a la playa", "Málaga", "playa", 95, 4.8, 3, "Daniel"],
  ["costa-03", "Refugio en la costa", "Alicante", "playa", 110, 4.7, 4, "Marina"],
  ["costa-04", "Estudio cerca del mar", "Valencia", "playa", 80, 4.6, 2, "Pablo"],
  ["costa-05", "Villa con vistas al mar", "Almería", "playa", 180, 4.9, 6, "Clara"],
  ["montana-01", "Cabaña entre montañas", "Huesca", "montana", 130, 4.8, 4, "Andrés"],
  ["montana-02", "Casa de montaña", "Granada", "montana", 115, 4.7, 5, "Elena"],
  ["montana-03", "Refugio en el valle", "Lleida", "montana", 90, 4.6, 2, "Miguel"],
  ["montana-04", "Apartamento en la sierra", "Madrid", "montana", 105, 4.8, 3, "Sara"],
  ["montana-05", "Cabaña en el bosque", "Asturias", "montana", 145, 4.9, 4, "Iván"],
  ["ciudad-01", "Piso en el centro", "Madrid", "ciudad", 135, 4.8, 4, "Laura"],
  ["ciudad-02", "Estudio luminoso", "Barcelona", "ciudad", 100, 4.7, 2, "Javier"],
  ["ciudad-03", "Apartamento urbano", "Sevilla", "ciudad", 85, 4.6, 3, "Carmen"],
  ["ciudad-04", "Ático en la ciudad", "Bilbao", "ciudad", 160, 4.9, 4, "Nicolás"],
  ["ciudad-05", "Casa cerca del centro", "Zaragoza", "ciudad", 92, 4.7, 5, "Alba"],
  ["campo-01", "Casa entre olivares", "Jaén", "campo", 125, 4.8, 6, "Marta"],
  ["campo-02", "Alojamiento rural", "Córdoba", "campo", 98, 4.7, 4, "Antonio"],
  ["campo-03", "Casa tranquila en el campo", "Salamanca", "campo", 88, 4.6, 3, "Irene"],
  ["campo-04", "Refugio rural", "Teruel", "campo", 108, 4.8, 4, "Diego"],
  ["campo-05", "Casa con jardín", "Girona", "campo", 155, 4.9, 6, "Ana"],
];

export const accommodations: Accommodation[] = accommodationSeeds.map(
  ([id, title, location, categoryId, pricePerNight, rating, guestCapacity, hostName]) => ({
    id,
    title,
    location,
    categoryIds: [categoryId],
    pricePerNight,
    rating,
    images: [
      { src: "/images/placeholder-exterior.svg", alt: `Imagen provisional del alojamiento ${title}` },
      { src: "/images/placeholder-interior.svg", alt: `Imagen provisional del interior de ${title}` },
    ],
    description: `Alojamiento ficticio en ${location} para hasta ${guestCapacity} huéspedes.`,
    host: { name: hostName },
    amenities,
    guestCapacity,
  }),
);