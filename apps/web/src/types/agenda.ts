export type SelectedReservation = { date: Date; count: number };

export type AgendaDay = {
  date: Date;
  key: string;
  reservationCount?: number;
  weekend: boolean;
  today: boolean;
  label: string;
};

export type AgendaScreenProps = {
  calendarController: import("@fullcalendar/react").CalendarController;
  daysPerPage: number;
  headerTitle: string;
  selectedReservation: SelectedReservation | null;
  isBlockScheduleModalOpen: boolean;
  onSetHeaderTitle: (date: Date) => void;
  onSelectReservation: (reservation: SelectedReservation | null) => void;
  onOpenBlockScheduleModal: () => void;
  onCloseBlockScheduleModal: () => void;
};
