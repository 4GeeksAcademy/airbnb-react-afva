import { useState } from "react";
import { nextGuestCount } from "./controls";

interface ReservationCardProps {
  pricePerNight: number;
  guestCapacity: number;
}

export const ReservationCard = ({ pricePerNight, guestCapacity }: ReservationCardProps) => {
  const [guests, setGuests] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const price = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(pricePerNight);
  const changeGuests = (direction: -1 | 1) => {
    setGuests((value) => nextGuestCount(value, direction, guestCapacity));
    setConfirmed(false);
  };

  return (
    <aside className="h-fit rounded-lg border border-neutral-200 p-6 shadow-sm">
      <p className="text-lg"><strong>{price}</strong> <span className="text-sm text-neutral-600">por noche</span></p>
      <div className="my-6 flex items-center justify-between gap-4">
        <div><p className="font-semibold">Huéspedes</p><p className="text-sm text-neutral-600">Máximo {guestCapacity}</p></div>
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Quitar huésped" disabled={guests <= 1} onClick={() => changeGuests(-1)} className="h-9 w-9 rounded-full border border-neutral-300 text-xl disabled:opacity-30">−</button>
          <span aria-live="polite">{guests}</span>
          <button type="button" aria-label="Añadir huésped" disabled={guests >= guestCapacity} onClick={() => changeGuests(1)} className="h-9 w-9 rounded-full border border-neutral-300 text-xl disabled:opacity-30">+</button>
        </div>
      </div>
      <button type="button" onClick={() => setConfirmed(true)} className="h-12 w-full rounded-lg bg-accent font-semibold text-white hover:bg-[#cc3e50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Reservar</button>
      {confirmed && <p role="status" className="mt-4 text-sm text-neutral-600">Solicitud simulada para {guests} {guests === 1 ? "huésped" : "huéspedes"}.</p>}
    </aside>
  );
};