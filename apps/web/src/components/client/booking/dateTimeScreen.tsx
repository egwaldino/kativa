import FullCalendar from "@fullcalendar/react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { bookingSlots as slots } from "@/lib/mock-data/booking-slots";
import type { DateTimeScreenProps } from "@/types/client-booking";
import { PriceWithDiscount } from "../promotions/priceWithDiscount";

const monthNames = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export function DateTimeScreen({
  month,
  setMonth,
  day,
  setDay,
  time,
  setTime,
  service,
  price,
  slotDiscounts,
  now,
  calendarController,
}: DateTimeScreenProps) {
  const today = now
    ? new Date(now.getFullYear(), now.getMonth(), now.getDate())
    : null;
  const selectedDate = new Date(
    month.getFullYear(),
    month.getMonth(),
    day || 17,
  );
  const selectedDateIsToday =
    today !== null && selectedDate.getTime() === today.getTime();
  const availableSlots =
    day === 0
      ? []
      : selectedDateIsToday && now
        ? slots.filter((slot) => {
            const [hour, minute] = slot.split(":").map(Number);
            return hour * 60 + minute > now.getHours() * 60 + now.getMinutes();
          })
        : slots;
  return (
    <section className="px-7 pb-5 pt-4">
      <div className="mb-4 flex min-h-[71px] w-full items-center justify-between rounded-[13px] bg-[#262626] px-5 shadow-[0_2px_37px_#00000040]">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-[#7f74ff]">Pagas no local</p>
            <PriceWithDiscount
              original={price.originalPrice}
              total={price.total}
              className="shrink-0 text-sm font-bold"
            />
          </div>
          <p className="mt-1 text-sm font-bold">
            {service.name}{" "}
            <span className="ml-2 text-xs font-normal text-neutral-300">
              {service.duration}min
            </span>
          </p>
        </div>
      </div>
      <div className="rounded-[15px] bg-[#262626] p-5 shadow-[0_2px_37px_#00000040]">
        <FullCalendar
          controller={calendarController}
          height="auto"
          initialView="bookingFortnight"
          firstDay={1}
          headerToolbar={false}
          duration={{ days: 14 }}
          dateAlignment="week"
          dateIncrement={{ days: 14 }}
          views={{
            bookingFortnight: ((props: {
              dateProfile: { currentRange: { start: Date; end: Date } };
            }) => (
              <BookingFortnightGrid
                {...props}
                month={month}
                day={day}
                today={today}
                now={now}
                controller={calendarController}
                onSelectDate={(date) => {
                  setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
                  setDay(date.getDate());
                  setTime("");
                }}
              />
            )) as never,
          }}
        />
        <div className="mt-7">
          <h2 className="text-xs font-semibold">
            {day > 0
              ? new Intl.DateTimeFormat("pt-PT", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                }).format(new Date(month.getFullYear(), month.getMonth(), day))
              : "Escolha um dia disponível"}
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {availableSlots.map((slot) => {
              const discount = slotDiscounts[slot] ?? 0;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  className={`flex h-10 items-center justify-center gap-2 rounded-md border text-sm font-semibold ${time === slot ? "border-[#7f74ff] bg-[#7f74ff]" : "border-neutral-500 bg-transparent"}`}>
                  {slot}
                  {discount > 0 && (
                    <>
                      <span aria-hidden="true" className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${time === slot ? "bg-black/25 text-white" : "bg-[#7f74ff]/25 text-[#c9c3ff]"}`}>
                        −{discount}%
                      </span>
                      <span className="sr-only">com {discount}% de desconto</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingFortnightGrid({
  dateProfile,
  month,
  day,
  today,
  now,
  controller,
  onSelectDate,
}: {
  dateProfile: { currentRange: { start: Date; end: Date } };
  month: Date;
  day: number;
  today: Date | null;
  now: Date | null;
  controller: import("@fullcalendar/react").CalendarController;
  onSelectDate: (date: Date) => void;
}) {
  const start = dateProfile.currentRange.start;
  const days = Array.from(
    { length: 14 },
    (_, index) =>
      new Date(start.getFullYear(), start.getMonth(), start.getDate() + index),
  );
  const firstDay = days[0];
  const lastDay = days[days.length - 1];
  const monthLabel =
    firstDay.getMonth() === lastDay.getMonth() &&
    firstDay.getFullYear() === lastDay.getFullYear()
      ? `${monthNames[firstDay.getMonth()]} ${firstDay.getFullYear()} · ${firstDay.getDate()}–${lastDay.getDate()}`
      : `${firstDay.getDate()} ${monthNames[firstDay.getMonth()]} – ${lastDay.getDate()} ${monthNames[lastDay.getMonth()]} ${lastDay.getFullYear()}`;

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-sm font-bold text-[#7f74ff]">{monthLabel}</h1>
        <div className="flex gap-3 text-[#7f74ff]">
          <button
            type="button"
            aria-label="Duas semanas anteriores"
            onClick={() => controller.prev()}>
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Duas semanas seguintes"
            onClick={() => controller.next()}>
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-y-2 text-center">
        {["S", "T", "Q", "Q", "S", "S", "D"].map((label, index) => (
          <span key={`${label}-${index}`} className="pb-1 text-sm font-bold">
            {label}
          </span>
        ))}
        {days.map((date, index) => {
          const currentMonth =
            date.getMonth() === month.getMonth() &&
            date.getFullYear() === month.getFullYear();
          const selected = date.getDate() === day && currentMonth;
          const dateStart = new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate(),
          );
          const isPast = today !== null && dateStart < today;
          const isToday =
            today !== null && dateStart.getTime() === today.getTime();
          const todayHasSlots =
            !isToday ||
            !now ||
            slots.some((slot) => {
              const [hour, minute] = slot.split(":").map(Number);
              return (
                hour * 60 + minute > now.getHours() * 60 + now.getMinutes()
              );
            });
          const disabled = isPast || !todayHasSlots;

          return (
            <button
              key={`${date.toISOString()}-${index}`}
              type="button"
              onClick={() => onSelectDate(date)}
              disabled={disabled}
              className={`mx-auto grid size-8 place-items-center rounded-md text-sm font-medium disabled:cursor-not-allowed disabled:text-neutral-600 ${selected ? "bg-[#7f74ff] text-white" : currentMonth ? "text-white" : "text-neutral-500"}`}>
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </>
  );
}
