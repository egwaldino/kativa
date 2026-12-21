import type { AgendaDay, SelectedReservation } from "@/types/agenda";
import { buildAgendaDays } from "@/services/agenda-service";

const weekDays = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado", "Domingo"];
const shortWeekDays = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export function AgendaCalendarView({ dateProfile, onReservationClick }: {
  dateProfile: { currentRange: { start: Date; end: Date } };
  onReservationClick: (reservation: SelectedReservation) => void;
}) {
  const days = buildAgendaDays(dateProfile.currentRange.start, dateProfile.currentRange.end);
  return <div>
    <div className="grid grid-cols-7 border-b border-white/10 bg-[#171717]">
      {weekDays.map((day, index) => <div key={day} className="border-r border-white/10 px-1.5 py-2.5 text-center text-xs font-medium text-neutral-400 last:border-r-0 sm:px-4 sm:py-3 sm:text-left sm:text-sm"><span className="sm:hidden">{shortWeekDays[index]}</span><span className="hidden sm:inline">{day}</span></div>)}
    </div>
    <div className="grid grid-cols-7">
      {days.map((day: AgendaDay) => <div key={day.key} className={`min-h-33 border-b border-r border-white/10 p-2 sm:p-3 ${day.weekend ? "bg-black" : "bg-[#171717]"} ${day.today ? "ring-2 ring-inset ring-white/60" : ""}`}>
        <button type="button" aria-pressed={day.today} aria-label={day.date.toLocaleDateString("pt-PT", { timeZone: "UTC" })} className="mb-2 inline-flex min-h-8 items-center rounded-lg px-2 text-left text-sm font-medium text-neutral-100">{day.label}</button>
        {day.reservationCount !== undefined && <button type="button" onClick={() => onReservationClick({ date: day.date, count: day.reservationCount! })} aria-label={`Ver ${day.reservationCount} ${day.reservationCount === 1 ? "reserva" : "reservas"} de ${day.date.toLocaleDateString("pt-PT", { timeZone: "UTC" })}`} className="flex w-full cursor-pointer items-center gap-2 truncate rounded-lg bg-[#292929] px-2.5 py-2 text-left text-xs text-neutral-200 transition hover:bg-[#363636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"><span className="size-1.5 shrink-0 rounded-full bg-neutral-300" />{day.reservationCount} {day.reservationCount === 1 ? "reserva" : "reservas"}</button>}
      </div>)}
    </div>
  </div>;
}
