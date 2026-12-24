import { todayInLuanda } from "@/lib/promotion-pricing";
import type {
  PromotionConfig,
  PromotionKind,
  PromotionServiceOption,
  PromotionWeekday,
} from "@/types/promotion";

// A semana começa à segunda-feira.
const WEEK_ORDER: PromotionWeekday[] = [1, 2, 3, 4, 5, 6, 0];

const dayFormat = new Intl.DateTimeFormat("pt-PT", { day: "numeric", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("pt-PT", { month: "short", timeZone: "UTC" });
const weekdayFormat = new Intl.DateTimeFormat("pt-PT", { weekday: "long", timeZone: "UTC" });

const withoutDot = (text: string) => text.replace(/\.$/, "");

// "2026-03-15" -> "15 mar"; com o ano quando não é o ano corrente (hora de Luanda).
export function formatShortDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  const instant = new Date(Date.UTC(year, month - 1, day));
  const text = `${dayFormat.format(instant)} ${withoutDot(monthFormat.format(instant))}`;
  return String(year) === todayInLuanda().slice(0, 4) ? text : `${text} ${year}`;
}

// 2023-01-01 foi um domingo, por isso o dia 0 (domingo) cai nessa data.
function weekdayName(day: PromotionWeekday): string {
  // O pt-PT não abrevia de forma estável, por isso ficam as 3 primeiras letras: seg, ter, qua...
  return weekdayFormat.format(new Date(Date.UTC(2023, 0, 1 + day))).slice(0, 3);
}

// ["ter","qua","qui"] -> "ter a qui"; dias soltos ficam separados por vírgulas.
export function formatWeekdays(days: PromotionWeekday[]): string {
  if (days.length === 7) return "todos os dias";
  const positions = days.map((day) => WEEK_ORDER.indexOf(day)).sort((a, b) => a - b);
  const isConsecutive = positions.every((position, index) => index === 0 || position === positions[index - 1] + 1);
  const names = positions.map((position) => weekdayName(WEEK_ORDER[position]));
  if (names.length >= 3 && isConsecutive) return `${names[0]} a ${names[names.length - 1]}`;
  return names.join(", ");
}

// Dados reais da promoção, ex.: "20%, ter a qui, 09:00–12:00".
export function describePromotion(kind: PromotionKind, config: PromotionConfig): string {
  const parts = [`${config.discountPercent}%`];

  if (kind === "primeira-visita") parts.push("primeira visita");
  if (kind === "oferta-por-periodo" && config.startDate && config.endDate) {
    parts.push(`${formatShortDate(config.startDate)} a ${formatShortDate(config.endDate)}`);
  }
  if (kind === "horario-tranquilo") {
    parts.push(formatWeekdays(config.weekdays));
    if (config.startTime && config.endTime) parts.push(`${config.startTime}–${config.endTime}`);
  }
  if (kind !== "oferta-por-periodo" && config.endDate) parts.push(`até ${formatShortDate(config.endDate)}`);

  return parts.join(", ");
}

// Condição escrita para o cliente, ex.: "Ter a qui, das 09:00 às 12:00".
export function describeCondition(kind: PromotionKind, config: PromotionConfig): string {
  const until = config.endDate ? ` · até ${formatShortDate(config.endDate)}` : "";
  switch (kind) {
    case "primeira-visita":
      return `Válido na primeira visita${until}`;
    case "oferta-por-periodo":
      return config.startDate && config.endDate
        ? `De ${formatShortDate(config.startDate)} a ${formatShortDate(config.endDate)}`
        : "Por tempo limitado";
    case "horario-tranquilo": {
      const days = formatWeekdays(config.weekdays);
      const label = days ? days.charAt(0).toUpperCase() + days.slice(1) : "Dias a definir";
      const hours = config.startTime && config.endTime ? `, das ${config.startTime} às ${config.endTime}` : "";
      return `${label}${hours}${until}`;
    }
  }
}

export function describeServices(config: PromotionConfig, services: PromotionServiceOption[]): string {
  if (config.serviceIds === "todos") return "Todos os serviços";
  const names = services.filter((service) => config.serviceIds.includes(service.id)).map((service) => service.name);
  if (names.length === 0) return "Serviços por definir";
  return names.length === 1 ? names[0] : `${names.length} serviços`;
}
