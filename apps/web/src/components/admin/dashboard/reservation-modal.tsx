"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  FiArrowLeft,
  FiCalendar,
  FiCheck,
  FiChevronRight,
  FiClock,
  FiPhone,
  FiX,
} from "react-icons/fi";
import type { SelectedReservation } from "@/types/agenda";

type ReservationStatus = "Confirmada" | "Concluída" | "Cancelada";
type DemoAppointment = {
  id: string;
  name: string;
  phone: string;
  service: string;
  time: string;
  duration: number;
  price: string;
};

const demoAppointments: Omit<DemoAppointment, "id">[] = [
  { name: "Ana Miguel", phone: "+244 923 640 215", service: "Unhas de gel", time: "09:00", duration: 30, price: "2.500" },
  { name: "Carla Fernandes", phone: "+244 933 120 456", service: "Gelinho", time: "11:30", duration: 25, price: "3.000" },
  { name: "Lúcia Mateus", phone: "+244 924 870 315", service: "Unhas de Natal", time: "14:00", duration: 35, price: "5.000" },
];

type ReservationModalProps = {
  reservation: SelectedReservation | null;
  onClose: () => void;
};

export function ReservationModal({ reservation, onClose }: ReservationModalProps) {
  const [selectedAppointment, setSelectedAppointment] = useState<DemoAppointment | null>(null);
  const [statuses, setStatuses] = useState<Record<string, ReservationStatus>>({});
  const reservationKey = reservation?.date.toISOString() ?? null;

  useEffect(() => {
    setSelectedAppointment(null);
  }, [reservationKey]);

  if (!reservation || typeof document === "undefined") return null;

  const dateLabel = new Intl.DateTimeFormat("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(reservation.date);
  const appointments = Array.from({ length: reservation.count }, (_, index) => {
    const appointment = demoAppointments[index % demoAppointments.length];
    return {
      ...appointment,
      id: `${reservation.date.toISOString().slice(0, 10)}-${index}`,
    };
  });
  const selectedStatus = selectedAppointment ? statuses[selectedAppointment.id] ?? "Confirmada" : null;

  function updateStatus(status: Exclude<ReservationStatus, "Confirmada">) {
    if (!selectedAppointment) return;
    setStatuses((current) => ({ ...current, [selectedAppointment.id]: status }));
  }

  return createPortal(
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/70 p-2 backdrop-blur-sm sm:p-4"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-dialog-title"
        className="my-auto max-h-[calc(100dvh-1rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-[#171717] p-4 text-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:p-5 md:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-2">
            {selectedAppointment && (
              <button
                type="button"
                aria-label="Voltar à lista de reservas"
                onClick={() => setSelectedAppointment(null)}
                className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg text-neutral-300 transition hover:bg-white/10 hover:text-white"
              >
                <FiArrowLeft aria-hidden="true" className="size-4" />
              </button>
            )}
            <div className="min-w-0">
              <p className="mb-1 text-sm text-neutral-400">{selectedAppointment ? "Detalhe da reserva" : "Reservas do dia"}</p>
              <h2 id="reservation-dialog-title" className="text-xl font-semibold capitalize">{dateLabel}</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes da reserva"
            className="grid size-10 shrink-0 touch-manipulation cursor-pointer place-items-center rounded-lg text-neutral-400 transition hover:bg-white/10 hover:text-white sm:size-9"
          >
            <FiX aria-hidden="true" className="size-5" />
          </button>
        </div>

        {selectedAppointment ? (
          <div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">{selectedAppointment.name}</h3>
                  <p className="mt-1 text-sm text-neutral-400">{selectedAppointment.service}</p>
                </div>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${selectedStatus === "Confirmada" ? "bg-white/10 text-neutral-200" : selectedStatus === "Concluída" ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"}`}>
                  {selectedStatus}
                </span>
              </div>
              <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm">
                <p className="flex items-center gap-2.5 text-neutral-300"><FiPhone aria-hidden="true" className="size-4 text-neutral-400" />{selectedAppointment.phone}</p>
                <p className="flex items-center gap-2.5 text-neutral-300"><FiCalendar aria-hidden="true" className="size-4 text-neutral-400" />{dateLabel}</p>
                <p className="flex items-center gap-2.5 text-neutral-300"><FiClock aria-hidden="true" className="size-4 text-neutral-400" />{selectedAppointment.time} · {selectedAppointment.duration} min</p>
                <div className="flex items-center justify-between border-t border-white/10 pt-3 font-medium">
                  <span className="text-neutral-400">Pagamento no estabelecimento</span>
                  <span>AOA {selectedAppointment.price}</span>
                </div>
              </div>
            </div>
            {selectedStatus === "Confirmada" ? (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => updateStatus("Cancelada")}
                  className="h-11 rounded-lg border border-red-400/30 text-sm font-medium text-red-300 transition hover:bg-red-500/10"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus("Concluída")}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white text-sm font-semibold text-black transition hover:bg-neutral-200"
                >
                  <FiCheck aria-hidden="true" className="size-4" /> Concluir
                </button>
              </div>
            ) : (
              <p className="mt-4 text-center text-sm text-neutral-400">
                Esta reserva foi {selectedStatus === "Concluída" ? "concluída" : "cancelada"}.
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {appointments.map((appointment) => {
              const status = statuses[appointment.id] ?? "Confirmada";
              return (
                <button
                  key={appointment.id}
                  type="button"
                  onClick={() => setSelectedAppointment(appointment)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 p-4 text-left transition hover:border-white/20 hover:bg-white/[0.04]"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-medium text-white">{appointment.name}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] ${status === "Confirmada" ? "bg-white/10 text-neutral-300" : status === "Concluída" ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"}`}>{status}</span>
                    </span>
                    <span className="mt-1 block text-sm text-neutral-400">{appointment.service} · {appointment.time}</span>
                  </span>
                  <FiChevronRight aria-hidden="true" className="size-5 shrink-0 text-neutral-500" />
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>,
    document.body,
  );
}
