import { FiCopy } from "react-icons/fi";
import type { ConfirmedScreenProps } from "@/types/client-booking";
import { ReservationPriceSummary } from "../promotions/reservationPriceSummary";

const dateFormat = new Intl.DateTimeFormat("pt-PT", {
  weekday: "short",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// "2026-12-22" é a data do serviço em Luanda: formata-se em UTC para o fuso do browser não mudar o dia.
function formatReservationDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return dateFormat.format(new Date(Date.UTC(year, month - 1, day)));
}

export function ConfirmedScreen({
  reservation,
  reservationId,
  copied,
  onCopy,
  onHome,
}: ConfirmedScreenProps) {
  return (
    <section className="px-7 pb-8 pt-4">
      <div className="rounded-[15px] bg-[#262626] p-5">
        <h1 className="text-center text-lg font-bold text-[#7f74ff]">
          Reserva confirmada
        </h1>
        <div className="mt-7">
          <p className="text-xs font-semibold text-[#7f74ff]">Data e hora</p>
          <p className="mt-1 text-sm font-semibold">
            {formatReservationDate(reservation.date)}{" "}
            · {reservation.time}
          </p>
        </div>
        <div className="mt-5">
          <p className="text-xs font-semibold text-[#7f74ff]">Morada</p>
          <a
            href="https://maps.google.com/?q=Rua+do+Patriota+25+Luanda"
            className="mt-1 block text-xs font-bold underline">
            RUA DO PATRIOTA 25, Luanda, Junto a casa dos frescos
          </a>
        </div>
        <div className="mt-5">
          <p className="text-xs font-semibold text-[#7f74ff]">ID da reserva</p>
          <button
            type="button"
            onClick={onCopy}
            className="mt-1 flex items-center gap-2 text-sm font-semibold">
            {copied ? "Copiado" : reservationId}
            <FiCopy aria-hidden="true" className="size-3" />
          </button>
        </div>
        <div className="mt-5 border-t border-neutral-600 pt-4">
          <p className="text-xs font-semibold text-[#7f74ff]">Serviço</p>
          <div className="mt-2 text-xs">
            <span>
              {reservation.serviceName}
              <span className="ml-2 text-neutral-400">
                {reservation.durationMinutes}min
              </span>
            </span>
          </div>
        </div>
        <ReservationPriceSummary reservation={reservation} />
      </div>
      <div className="mt-6">
        <h2 className="text-sm font-bold text-[#7f74ff]">
          Quer a sua própria Página de Reservas?
        </h2>
        <p className="mt-2 text-sm">
          Automatize reservas e lembretes para economizar inúmeras horas.
        </p>
        <label className="mt-4 block">
          <span className="sr-only">E-mail</span>
          <input
            type="email"
            placeholder="salaodamaria@exemplo.com"
            className="h-10 w-full rounded-xl border border-white bg-transparent px-4 text-base outline-none placeholder:text-neutral-400 focus:border-[#7f74ff]"
          />
        </label>
        <button
          type="button"
          className="mt-3 h-11 w-full rounded-xl bg-[#5b4eff] text-sm font-semibold">
          Obtenha a sua Página de Reservas
        </button>
      </div>
      <button
        type="button"
        onClick={onHome}
        className="mt-5 h-10 w-full rounded-xl border border-white/50 text-sm text-neutral-300 transition-colors hover:bg-white/5 motion-reduce:transition-none">
        Voltar ao início
      </button>
    </section>
  );
}
