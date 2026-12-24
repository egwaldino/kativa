"use client";

import { useEffect, useState } from "react";
import FullCalendar, { useCalendarController } from "@fullcalendar/react";
import {
  FiArrowLeft,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiCopy,
  FiSmartphone,
} from "react-icons/fi";
import { clientBookingServices } from "@/lib/mock-data/client-booking";
import { formatKwanzas } from "@/lib/format-money";
import { useClientHomeSearch } from "@/hooks/use-client-home-search";
import type { ClientBookingService } from "@/types/client-booking";
import { ClientHome, ClientHomeNavbar } from "../home/clientHome";

type Screen = "home" | "datetime" | "details" | "confirmed";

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
const slots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
];

function displayTenant(tenant: string) {
  return tenant === "castellino"
    ? "castellino.tukwenda.ao"
    : `${tenant}.tukwenda.ao`;
}

export function BookingFlow({
  tenant,
  embedded = false,
}: {
  tenant: string;
  embedded?: boolean;
}) {
  const [screen, setScreen] = useState<Screen>("home");
  const [service, setService] = useState<ClientBookingService>(
    clientBookingServices[0],
  );
  const [month, setMonth] = useState(new Date(2026, 11, 1));
  const [day, setDay] = useState(0);
  const [time, setTime] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  const calendarController = useCalendarController();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submittedPhone, setSubmittedPhone] = useState("");
  const [copied, setCopied] = useState(false);
  const homeSearch = useClientHomeSearch(clientBookingServices);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const currentTime = new Date();
      const todayHasSlots = slots.some((slot) => {
        const [hour, minute] = slot.split(":").map(Number);
        return (
          hour * 60 + minute >
          currentTime.getHours() * 60 + currentTime.getMinutes()
        );
      });

      setNow(currentTime);
      setMonth(new Date(currentTime.getFullYear(), currentTime.getMonth(), 1));
      setDay(todayHasSlots ? currentTime.getDate() : 0);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const goToBooking = (selected: ClientBookingService) => {
    setService(selected);
    setScreen("datetime");
  };
  const back = () =>
    setScreen(
      screen === "confirmed"
        ? "home"
        : screen === "details"
          ? "datetime"
          : "home",
    );
  const confirmBooking = () => {
    const phoneNumber = phone.trim();
    if (!name.trim() || !phoneNumber) return;

    setSubmittedPhone(phoneNumber);
    setName("");
    setPhone("");
    setScreen("confirmed");
  };
  const returnHome = () => {
    setScreen("home");
    setName("");
    setPhone("");
    setSubmittedPhone("");
    setTime("");
    setService(clientBookingServices[0]);

    if (now) {
      const todayHasSlots = slots.some((slot) => {
        const [hour, minute] = slot.split(":").map(Number);
        return hour * 60 + minute > now.getHours() * 60 + now.getMinutes();
      });
      setMonth(new Date(now.getFullYear(), now.getMonth(), 1));
      setDay(todayHasSlots ? now.getDate() : 0);
    } else {
      setDay(0);
    }
  };

  return (
    <>
      {!embedded && (
        <section className="relative hidden min-h-dvh overflow-hidden bg-[#09090b] px-6 text-white min-[640px]:grid min-[640px]:place-items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(91,78,255,0.2),transparent_42%)]"
          />
          <div className="relative mx-auto flex w-full max-w-md flex-col items-center text-center">
            <p className="mb-12 text-lg font-bold tracking-[0.3em]">TUKWENDA</p>
            <div className="grid size-24 place-items-center rounded-[30px] border border-white/10 bg-white/[0.04] shadow-[0_0_70px_rgba(91,78,255,0.16)]">
              <FiSmartphone
                aria-hidden="true"
                className="size-11 text-[#9b91ff]"
                strokeWidth={1.4}
              />
            </div>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#9b91ff]">
              Uma experiência pensada para ti
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              A tua próxima reserva começa no telefone.
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-400 sm:text-base">
              Abre esta página no telemóvel para explorar os serviços e marcar a
              tua visita com mais conforto.
            </p>
            <div className="mt-10 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-neutral-400">
              <span className="size-1.5 rounded-full bg-[#8b7cff]" />
              Disponível em ecrãs de telefone
            </div>
          </div>
        </section>
      )}
      {!embedded && (
        <section className="relative hidden min-h-dvh overflow-hidden bg-[#09090b] px-5 text-white max-[319px]:grid max-[319px]:place-items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(91,78,255,0.18),transparent_44%)]"
          />
          <div className="relative mx-auto flex w-full max-w-xs flex-col items-center text-center">
            <p className="mb-10 text-sm font-bold tracking-[0.3em]">TUKWENDA</p>
            <div className="grid size-20 place-items-center rounded-[26px] border border-white/10 bg-white/[0.04]">
              <FiSmartphone
                aria-hidden="true"
                className="size-9 text-[#9b91ff]"
                strokeWidth={1.4}
              />
            </div>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b91ff]">
              Quase lá
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">
              Precisamos de um pouco mais de espaço.
            </h1>
            <p className="mt-3 text-sm leading-6 text-neutral-400">
              Esta página de reservas funciona melhor num ecrã com pelo menos
              320 px de largura. Experimenta um telefone maior ou roda o teu
              dispositivo.
            </p>
          </div>
        </section>
      )}
      <main
        className={
          embedded
            ? "relative h-[892px] w-[440px] origin-top-left overflow-hidden bg-black text-white"
            : "hidden h-dvh overflow-hidden bg-black text-white min-[320px]:block min-[640px]:hidden"
        }
        style={
          embedded ? { transform: "scale(calc(100cqw / 440px))" } : undefined
        }>
        <div
          className={`mx-auto bg-black pb-7 ${embedded ? "booking-preview-scrollbar h-full w-[440px] max-w-none overflow-x-hidden overflow-y-auto" : "h-full w-full max-w-[444px] overflow-x-hidden overflow-y-auto"}`}>
          <header className="sticky top-0 z-10 flex h-12 items-center justify-between bg-black px-5">
            {(screen === "datetime" || screen === "details") && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={back}
                  aria-label="Voltar"
                  className="grid size-8 shrink-0 place-items-center rounded-full text-white">
                  <FiArrowLeft className="size-4" />
                </button>
              </div>
            )}
            {screen === "home" && (
              <span className="absolute left-1/2 max-w-[calc(100%-64px)] -translate-x-1/2 truncate text-center text-sm font-normal text-neutral-400">
                {displayTenant(tenant)}
              </span>
            )}
            {screen === "datetime" && (
              <button
                type="button"
                onClick={() => setScreen("details")}
                disabled={day === 0 || !time}
                className="h-9 translate-y-1 rounded-xl bg-[#5b4eff] px-4 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none">
                Continuar
              </button>
            )}
            {screen === "details" && (
              <button
                type="button"
                onClick={confirmBooking}
                disabled={!name.trim() || !phone.trim()}
                className="h-9 translate-y-1 rounded-xl bg-[#5b4eff] px-4 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none">
                Confirmar
              </button>
            )}
          </header>

          {screen === "home" && (
            <ClientHome
              services={homeSearch.filteredServices}
              onBook={goToBooking}
            />
          )}
          {screen === "datetime" && (
            <DateTimeScreen
              month={month}
              setMonth={setMonth}
              day={day}
              setDay={setDay}
              time={time}
              setTime={setTime}
              service={service}
              now={now}
              calendarController={calendarController}
            />
          )}
          {screen === "details" && (
            <DetailsScreen
              name={name}
              setName={setName}
              phone={phone}
              setPhone={setPhone}
              service={service}
              month={month}
              day={day}
              time={time}
            />
          )}
          {screen === "confirmed" && (
            <ConfirmedScreen
              service={service}
              month={month}
              day={day}
              time={time}
              reservationId={submittedPhone}
              copied={copied}
              onCopy={() => {
                void navigator.clipboard?.writeText(submittedPhone);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1800);
              }}
              onHome={returnHome}
            />
          )}
        </div>
        {screen === "home" && (
          <ClientHomeNavbar
            searchOpen={homeSearch.searchOpen}
            searchQuery={homeSearch.searchQuery}
            onOpenSearch={homeSearch.openSearch}
            onCloseSearch={homeSearch.closeSearch}
            onSearchQueryChange={homeSearch.setSearchQuery}
          />
        )}
      </main>
    </>
  );
}

function DateTimeScreen({
  month,
  setMonth,
  day,
  setDay,
  time,
  setTime,
  service,
  now,
  calendarController,
}: {
  month: Date;
  setMonth: (value: Date) => void;
  day: number;
  setDay: (value: number) => void;
  time: string;
  setTime: (value: string) => void;
  service: ClientBookingService;
  now: Date | null;
  calendarController: import("@fullcalendar/react").CalendarController;
}) {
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
            <span className="shrink-0 text-sm font-bold">
              AOA {formatKwanzas(service.price)}
            </span>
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
            {availableSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setTime(slot)}
                className={`h-10 rounded-md border text-sm font-semibold ${time === slot ? "border-[#7f74ff] bg-[#7f74ff]" : "border-neutral-500 bg-transparent"}`}>
                {slot}
              </button>
            ))}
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
            <FiChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Duas semanas seguintes"
            onClick={() => controller.next()}>
            <FiChevronRight />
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

function DetailsScreen({
  name,
  setName,
  phone,
  setPhone,
  service,
  month,
  day,
  time,
}: {
  name: string;
  setName: (value: string) => void;
  phone: string;
  setPhone: (value: string) => void;
  service: ClientBookingService;
  month: Date;
  day: number;
  time: string;
}) {
  return (
    <section className="px-7 pb-8 pt-4">
      <div className="mb-4">
        <SummaryCard service={service} />
      </div>
      <div className="rounded-[15px] bg-[#262626] p-5">
        <label className="block text-sm font-semibold text-[#7f74ff]">
          Nome completo <span className="text-white">*</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ex: Juliana Martins"
            autoComplete="name"
            className="mt-1 h-10 w-full rounded-xl border border-white bg-transparent px-3 text-base font-normal text-white outline-none placeholder:text-neutral-400 focus:border-[#7f74ff]"
          />
        </label>
        <label className="mt-3 block text-sm font-semibold text-[#7f74ff]">
          Whatsapp <span className="text-white">*</span>
          <div className="mt-1 grid grid-cols-[82px_1fr] gap-3">
            <select
              aria-label="Indicativo do país"
              className="h-10 min-w-0 appearance-none rounded-xl border border-white bg-[#262626] px-3 text-base font-normal text-white">
              <option>+244</option>
            </select>
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Ex: 999 888 777"
              inputMode="tel"
              autoComplete="tel-national"
              className="h-10 w-full min-w-0 rounded-xl border border-white bg-transparent px-3 text-base font-normal text-white outline-none placeholder:text-neutral-400 focus:border-[#7f74ff]"
            />
          </div>
        </label>
        <div className="mt-7 rounded-xl bg-black p-5 text-xs leading-[1.4] text-neutral-400">
          <p className="font-bold text-[#7f74ff]">Política de cancelamento:</p>
          <p className="mt-1">
            Podes cancelar ou remarcar até 24h antes do horário reservado.
          </p>
          <p className="mt-3 font-bold text-[#7f74ff]">
            Informações adicionais:
          </p>
          <p className="mt-1">
            Ao fazer reservas com a Castellino, poderás receber comunicações
            específicas da tua marcação em nome da Tukwenda App.
          </p>
          <p className="mt-3">
            Inclui confirmações, recibos e lembretes via whatsapp.
          </p>
        </div>
        <div className="mt-5 border-t border-neutral-700 pt-4 text-xs text-neutral-300">
          <p className="flex items-center gap-2">
            <FiCalendar />{" "}
            {new Intl.DateTimeFormat("pt-PT", {
              day: "numeric",
              month: "long",
              year: "numeric",
            }).format(
              new Date(month.getFullYear(), month.getMonth(), day),
            )}{" "}
            às {time}
          </p>
        </div>
      </div>
      <div className="my-5 flex items-center justify-center gap-3 py-3">
        <span className="text-[9px] font-bold text-[#7f74ff]">TUKWENDA</span>
        <div>
          <p className="text-xs font-bold">
            Desenvolva a sua marca com Tukwenda App
          </p>
          <p className="text-[10px] text-neutral-400">
            Ter reservas nunca foi tão fácil
          </p>
        </div>
      </div>
    </section>
  );
}

function SummaryCard({ service }: { service: ClientBookingService }) {
  return (
    <div className="flex min-h-[71px] items-center rounded-[13px] bg-[#262626] px-5 py-3">
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-[#7f74ff]">Pagas no local</p>
          <p className="shrink-0 text-sm font-bold">AOA {formatKwanzas(service.price)}</p>
        </div>
        <p className="mt-1 text-sm font-bold">
          {service.name}{" "}
          <span className="ml-2 text-xs font-normal text-neutral-300">
            {service.duration}min
          </span>
        </p>
      </div>
    </div>
  );
}

function ConfirmedScreen({
  service,
  month,
  day,
  time,
  reservationId,
  copied,
  onCopy,
  onHome,
}: {
  service: ClientBookingService;
  month: Date;
  day: number;
  time: string;
  reservationId: string;
  copied: boolean;
  onCopy: () => void;
  onHome: () => void;
}) {
  return (
    <section className="px-7 pb-8 pt-4">
      <div className="rounded-[15px] bg-[#262626] p-5">
        <h1 className="text-center text-lg font-bold text-[#7f74ff]">
          Reserva confirmada
        </h1>
        <div className="mt-7">
          <p className="text-xs font-semibold text-[#7f74ff]">Data e hora</p>
          <p className="mt-1 text-sm font-semibold">
            {new Intl.DateTimeFormat("pt-PT", {
              weekday: "short",
              day: "numeric",
              month: "long",
              year: "numeric",
            }).format(
              new Date(month.getFullYear(), month.getMonth(), day),
            )}{" "}
            · {time}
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
            <FiCopy className="size-3" />
          </button>
        </div>
        <div className="mt-5 border-t border-neutral-600 pt-4">
          <p className="text-xs font-semibold text-[#7f74ff]">Serviço</p>
          <div className="mt-2 text-xs">
            <span>
              {service.name}
              <span className="ml-2 text-neutral-400">
                {service.duration}min
              </span>
            </span>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-[#7f74ff]">Pagas no local</p>
          <span className="shrink-0 text-sm font-bold">
            AOA {formatKwanzas(service.price)}
          </span>
        </div>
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
