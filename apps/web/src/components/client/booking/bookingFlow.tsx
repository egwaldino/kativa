"use client";

import { useEffect, useState } from "react";
import { useCalendarController } from "@fullcalendar/react";
import { FiArrowLeft } from "react-icons/fi";
import { clientBookingServices } from "@/lib/mock-data/client-booking";
import { bookingSlots as slots } from "@/lib/mock-data/booking-slots";
import { useClientHomeSearch } from "@/hooks/use-client-home-search";
import { useClientPromotions } from "@/hooks/use-client-promotions";
import { bookingDateOf } from "@/lib/booking-date";
import { isFirstVisit, normalizePhone } from "@/lib/first-visit";
import type { ClientBookingService } from "@/types/client-booking";
import type { Reservation } from "@/types/reservation";
import { ClientHome, ClientHomeNavbar } from "../home/clientHome";
import { ConfirmedScreen } from "./confirmedScreen";
import { DateTimeScreen } from "./dateTimeScreen";
import { DetailsScreen } from "./detailsScreen";
import { ViewportNotices } from "./viewportNotices";

type Screen = "home" | "datetime" | "details" | "confirmed";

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
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const homeSearch = useClientHomeSearch(clientBookingServices);
  const promotions = useClientPromotions();

  // Preço e descontos seguem sempre a data e a hora escolhidas (hora de Luanda).
  const serviceDate = bookingDateOf(month, day);
  const offer = promotions.offerFor(service, serviceDate || undefined);
  const price =
    serviceDate && time
      ? promotions.priceFor(service, serviceDate, time, isFirstVisit(phone))
      : offer.price;
  const slotDiscounts = serviceDate ? promotions.slotDiscounts(service, serviceDate, slots) : {};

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

    setReservation({
      serviceId: service.id,
      serviceName: service.name,
      date: serviceDate,
      time,
      customerName: name.trim(),
      customerPhone: normalizePhone(phoneNumber),
      durationMinutes: service.duration,
      originalPrice: price.originalPrice,
      discountAmount: price.discountAmount,
      total: price.total,
      promotion: price.promotion,
    });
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
    setReservation(null);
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
      {!embedded && <ViewportNotices />}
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
                  <FiArrowLeft aria-hidden="true" className="size-4" />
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
              promotions={promotions.activePromotions}
              offerFor={promotions.offerFor}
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
              price={price}
              slotDiscounts={slotDiscounts}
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
              price={price}
              conditionNotes={offer.notes}
              month={month}
              day={day}
              time={time}
            />
          )}
          {screen === "confirmed" && reservation && (
            <ConfirmedScreen
              reservation={reservation}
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
