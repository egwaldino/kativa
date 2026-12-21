import type { AgendaDay } from "@/types/agenda";

const DAY_MS = 86400000;

export function dateKey(date: Date): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

export function todayKey(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function buildAgendaDays(start: Date, end: Date, now = new Date()): AgendaDay[] {
  const firstDay = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
  const endDay = Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate());
  const today = todayKey(now);
  let upcomingDaysWithReservations = 0;
  return Array.from({ length: Math.round((endDay - firstDay) / DAY_MS) }, (_, index) => {
    const date = new Date(firstDay + index * DAY_MS);
    const key = dateKey(date);
    const weekday = date.getUTCDay();
    let reservationCount: number | undefined;
    if (key >= today && weekday !== 0 && upcomingDaysWithReservations < 5) {
      reservationCount = upcomingDaysWithReservations === 0 ? 1 : 2;
      upcomingDaysWithReservations += 1;
    }
    return { date, key, reservationCount, weekend: weekday === 0 || weekday === 6, today: key === today,
      label: date.getUTCDate() === 1 ? new Intl.DateTimeFormat("pt-PT", { day: "numeric", month: "long", timeZone: "UTC" }).format(date) : String(date.getUTCDate()) };
  });
}

export function formatAgendaTitle(date: Date): string {
  const title = new Intl.DateTimeFormat("pt-PT", { month: "long", year: "numeric" }).format(date);
  return title.replace(/^./, (letter) => letter.toLocaleUpperCase("pt-PT"));
}
