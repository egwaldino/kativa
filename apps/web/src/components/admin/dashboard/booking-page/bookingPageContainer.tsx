"use client";

import { useBookingPage } from "@/hooks/use-booking-page";
import { BookingPageScreen } from "./bookingPageScreen";

export function BookingPageContainer() {
  const bookingPage = useBookingPage();

  return (
    <BookingPageScreen
      workDays={bookingPage.workDays}
      onWorkDayEnabledChange={bookingPage.setDayEnabled}
      onWorkDayTimeChange={bookingPage.setDayTime}
    />
  );
}
