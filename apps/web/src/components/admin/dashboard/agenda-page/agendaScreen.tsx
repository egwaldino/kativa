"use client";

import FullCalendar from "@fullcalendar/react";
import { FiChevronLeft, FiChevronRight, FiLock } from "react-icons/fi";
import type { AgendaScreenProps } from "@/types/agenda";
import { AgendaCalendarView } from "./agendaCalendarView";
import { ReservationModal } from "../reservation-modal";
import { BlockScheduleContainer } from "./blockScheduleContainer";
import { DashboardSidebar } from "../dashboard-sidebar";

export function AgendaScreen({
  calendarController,
  daysPerPage,
  headerTitle,
  selectedReservation,
  isBlockScheduleModalOpen,
  onSetHeaderTitle,
  onSelectReservation,
  onOpenBlockScheduleModal,
  onCloseBlockScheduleModal,
}: AgendaScreenProps) {
  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-black text-white">
      <DashboardSidebar section="agenda" />
      <main className="h-dvh min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-clip px-3 py-3 sm:px-6 sm:py-5 lg:px-8 lg:py-7">
        <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6 sm:gap-4">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-2xl">
            Agenda
          </h1>
          <button
            type="button"
            onClick={onOpenBlockScheduleModal}
            className="inline-flex h-11 shrink-0 touch-manipulation cursor-pointer items-center gap-2 rounded-xl bg-white px-3 text-sm font-semibold text-black sm:h-10 sm:px-4">
            <FiLock aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">Bloquear horário</span>
            <span className="sm:hidden">Bloquear</span>
          </button>
        </div>
        <section
          aria-label={`Agenda de ${daysPerPage} dias`}
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717]">
          <div className="flex min-h-19 items-center justify-between gap-1 border-b border-white/10 px-2 py-2 sm:gap-4 sm:px-6 sm:py-0">
            <h2 className="shrink-0 whitespace-nowrap text-[16px] font-semibold text-neutral-100 sm:text-lg">
              {headerTitle}
            </h2>
            <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
              <button
                type="button"
                onClick={() => calendarController.today()}
                className="h-9 rounded-lg border border-white/10 px-1.5 text-xs font-medium text-neutral-200 transition hover:bg-white/10 sm:h-10 sm:px-3 sm:text-sm">
                Hoje
              </button>
              <button
                type="button"
                aria-label="Período anterior"
                onClick={() => calendarController.prev()}
                className="grid size-9 cursor-pointer place-items-center rounded-lg border border-white/10 text-neutral-200 transition hover:bg-white/10 sm:size-10">
                <FiChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Próximo período"
                onClick={() => calendarController.next()}
                className="grid size-9 cursor-pointer place-items-center rounded-lg border border-white/10 text-neutral-200 transition hover:bg-white/10 sm:size-10">
                <FiChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
          <div
            role="region"
            aria-label="Agenda; desliza horizontalmente para ver todos os dias"
            tabIndex={0}
            className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white">
            <div className="min-w-175 sm:min-w-190">
              <FullCalendar
                controller={calendarController}
                height="auto"
                initialView="agendaResponsive"
                initialDate="2026-12-14"
                firstDay={1}
                headerToolbar={false}
                duration={{ days: daysPerPage }}
                dateAlignment="week"
                dateIncrement={{ days: daysPerPage }}
                views={{
                  agendaResponsive: ((props: {
                    dateProfile: { currentRange: { start: Date; end: Date } };
                  }) => (
                    <AgendaCalendarView
                      {...props}
                      onReservationClick={onSelectReservation}
                    />
                  )) as never,
                }}
                datesSet={(info) => onSetHeaderTitle(info.start)}
              />
            </div>
          </div>
        </section>
      </main>
      <ReservationModal
        key={selectedReservation?.date.toISOString() ?? "closed"}
        reservation={selectedReservation}
        onClose={() => onSelectReservation(null)}
      />
      <BlockScheduleContainer
        open={isBlockScheduleModalOpen}
        onClose={onCloseBlockScheduleModal}
      />
    </div>
  );
}
