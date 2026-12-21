import type { WorkDay } from "@/types/booking-page";

export const initialWorkDays: WorkDay[] = [
  { name: "Segunda", enabled: true, start: "09:00", end: "18:00" },
  { name: "Terça", enabled: true, start: "09:00", end: "18:00" },
  { name: "Quarta", enabled: true, start: "09:00", end: "18:00" },
  { name: "Quinta", enabled: true, start: "09:00", end: "18:00" },
  { name: "Sexta", enabled: true, start: "09:00", end: "18:00" },
  { name: "Sábado", enabled: true, start: "09:00", end: "18:00" },
  { name: "Domingo", enabled: false, start: "09:00", end: "18:00" },
];

