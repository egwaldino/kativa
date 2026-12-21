"use client";
import { useState } from "react";
import { initialWorkDays } from "@/lib/mock-data/booking-page";

export function useBookingPage() {
  const [workDays, setWorkDays] = useState(initialWorkDays);

  function setDayEnabled(name: string, enabled: boolean) {
    setWorkDays((days) => days.map((day) =>
      day.name === name ? { ...day, enabled } : day,
    ));
  }

  function setDayTime(name: string, field: "start" | "end", value: string) {
    setWorkDays((days) => days.map((day) =>
      day.name === name ? { ...day, [field]: value } : day,
    ));
  }

  return { workDays, setDayEnabled, setDayTime };
}
