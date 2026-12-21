"use client";

import { useCalendarController } from "@fullcalendar/react";
import { useAgenda } from "@/hooks/use-agenda";
import { AgendaScreen } from "./agendaScreen";

export function AgendaContainer() {
  const calendarController = useCalendarController();
  const agenda = useAgenda();

  return (
    <AgendaScreen
      calendarController={calendarController}
      daysPerPage={agenda.daysPerPage}
      headerTitle={agenda.headerTitle}
      selectedReservation={agenda.selectedReservation}
      isBlockScheduleModalOpen={agenda.isBlockScheduleModalOpen}
      onSetHeaderTitle={agenda.setHeaderTitle}
      onSelectReservation={agenda.setSelectedReservation}
      onOpenBlockScheduleModal={() => agenda.setIsBlockScheduleModalOpen(true)}
      onCloseBlockScheduleModal={() => agenda.setIsBlockScheduleModalOpen(false)}
    />
  );
}
