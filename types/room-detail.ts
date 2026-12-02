import type { Accommodation, Host } from "@/types/accommodation";

export type HostDetail = Host & {
  avatarUrl: string;
  yearsHosting: number;
};

export type RoomDetail = Accommodation & {
  reviewCount: number;
  host: HostDetail;
};