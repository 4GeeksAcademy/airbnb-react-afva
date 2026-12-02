import { notFound } from "next/navigation";
import { RoomContent } from "@/components/room/RoomContent";
import { accommodations } from "@/data/accommodations";
import type { RoomDetail } from "@/types/room-detail";

interface RoomPageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => accommodations.map((accommodation) => ({ id: accommodation.id }));

const RoomPage = async ({ params }: RoomPageProps) => {
  const { id } = await params;
  const index = accommodations.findIndex((accommodation) => accommodation.id === id);
  if (index === -1) notFound();

  const accommodation = accommodations[index];
  const detail: RoomDetail = {
    ...accommodation,
    reviewCount: 12 + index * 3,
    host: { ...accommodation.host, avatarUrl: "/images/placeholder-host.svg", yearsHosting: 2 + (index % 8) },
  };

  return <RoomContent accommodation={detail} />;
};

export default RoomPage;