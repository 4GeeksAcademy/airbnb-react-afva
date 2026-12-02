export interface Category {
  id: string;
  label: string;
}

export interface AccommodationImage {
  src: string;
  alt: string;
}

export interface Host {
  name: string;
  description?: string;
}

export interface Amenity {
  id: string;
  label: string;
}

export interface Accommodation {
  id: string;
  title: string;
  location: string;
  categoryIds: string[];
  pricePerNight: number;
  rating: number;
  images: [AccommodationImage, ...AccommodationImage[]];
  description: string;
  host: Host;
  amenities: Amenity[];
  guestCapacity: number;
}