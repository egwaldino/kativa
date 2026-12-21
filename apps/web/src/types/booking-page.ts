export type WorkDay = { name: string; enabled: boolean; start: string; end: string };

export type BookingPageScreenProps = {
  workDays: WorkDay[];
  onWorkDayEnabledChange: (dayName: string, enabled: boolean) => void;
  onWorkDayTimeChange: (dayName: string, field: "start" | "end", value: string) => void;
};
