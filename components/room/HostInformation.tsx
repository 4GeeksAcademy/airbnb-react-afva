import Image from "next/image";
import type { HostDetail } from "@/types/room-detail";

interface HostInformationProps {
  host: HostDetail;
}

export const HostInformation = ({ host }: HostInformationProps) => (
  <section className="flex items-center gap-4 border-b border-neutral-200 py-7">
    <Image src={host.avatarUrl} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
    <div><h2 className="font-semibold">Anfitrión: {host.name}</h2><p className="mt-1 text-sm text-neutral-600">{host.yearsHosting} años como anfitrión</p></div>
  </section>
);