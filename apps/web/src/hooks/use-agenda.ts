"use client";

import { useEffect, useState } from "react";
import type { SelectedReservation } from "@/types/agenda";
import { formatAgendaTitle } from "@/services/agenda-service";

export function useAgenda() {
  const [daysPerPage, setDaysPerPage] = useState(21);
  const [headerTitle, setHeaderTitle] = useState("Dezembro de 2026");
  const [selectedReservation, setSelectedReservation] = useState<SelectedReservation | null>(null);
  const [isBlockScheduleModalOpen, setIsBlockScheduleModalOpen] = useState(false);

  useEffect(() => {
    const fourWeekLayout = window.matchMedia("(max-width: 639px), (min-width: 1536px) and (min-height: 850px)");
    const updateDaysPerPage = () => setDaysPerPage(fourWeekLayout.matches ? 28 : 21);
    updateDaysPerPage();
    fourWeekLayout.addEventListener("change", updateDaysPerPage);
    return () => fourWeekLayout.removeEventListener("change", updateDaysPerPage);
  }, []);

  return {
    daysPerPage,
    headerTitle,
    setHeaderTitle: (date: Date) => setHeaderTitle(formatAgendaTitle(date)),
    selectedReservation,
    setSelectedReservation,
    isBlockScheduleModalOpen,
    setIsBlockScheduleModalOpen,
  };
}
