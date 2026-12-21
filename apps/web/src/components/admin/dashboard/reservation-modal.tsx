import { FiX } from "react-icons/fi";
import { createPortal } from "react-dom";
import type { SelectedReservation } from "@/types/agenda";

type ReservationModalProps = {
  reservation: SelectedReservation | null;
  onClose: () => void;
};

export function ReservationModal({ reservation, onClose }: ReservationModalProps) {
  if (!reservation || typeof document === "undefined") return null;

  const dateLabel = new Intl.DateTimeFormat("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(reservation.date);

  return createPortal(
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/70 p-2 backdrop-blur-sm sm:p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-dialog-title"
        className="my-auto max-h-[calc(100dvh-1rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-[#171717] p-4 text-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:p-5 md:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-sm text-neutral-400">Reservas do dia</p>
            <h2 id="reservation-dialog-title" className="text-xl font-semibold capitalize">
              {dateLabel}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes da reserva"
            className="grid size-11 touch-manipulation cursor-pointer place-items-center rounded-lg text-neutral-400 transition hover:bg-white/10 hover:text-white sm:size-9">
            <FiX aria-hidden="true" className="size-5" />
          </button>
        </div>
        <div className="space-y-3">
          {Array.from({ length: reservation.count }, (_, index) => {
            const appointment = [
              { name: "Ana Miguel", service: "Manicure gel", time: "09:00" },
              { name: "Carla Fernandes", service: "Pedicure", time: "11:30" },
            ][index % 2];

            return (
              <article key={`${appointment.time}-${index}`} className="rounded-xl border border-white/10 bg-black/30 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-medium">{appointment.name}</h3>
                    <p className="mt-1 text-sm text-neutral-400">{appointment.service}</p>
                  </div>
                  <span className="rounded-lg bg-[#292929] px-3 py-1.5 text-sm font-medium">{appointment.time}</span>
                </div>
                <p className="mt-3 text-xs text-emerald-400">Confirmada · demonstração</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>,
    document.body,
  );
}
