import type {
  PriceContext,
  PriceResult,
  PromotionStatus,
  PromotionWeekday,
  PublishedPromotion,
} from "@/types/promotion";

const LUANDA_TIME_ZONE = "Africa/Luanda";

// Data de hoje em Luanda ("AAAA-MM-DD"), independente do fuso do browser.
export function todayInLuanda(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: LUANDA_TIME_ZONE }).format(now);
}

// Dia da semana de uma data "AAAA-MM-DD" (0 = domingo). Usa UTC só para evitar
// que o fuso do browser desloque o dia.
export function weekdayOf(date: string): PromotionWeekday {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay() as PromotionWeekday;
}

export function getPromotionStatus(promotion: PublishedPromotion, today: string): PromotionStatus {
  const { endDate } = promotion.config;
  if (endDate && endDate < today) return "terminada";
  return promotion.state;
}

// As condições valem para a data e hora do SERVIÇO, não para o momento da reserva.
export function isPromotionApplicable(promotion: PublishedPromotion, context: PriceContext): boolean {
  if (promotion.state !== "ativa") return false;

  const { config } = promotion;
  const coversService = config.serviceIds === "todos" || config.serviceIds.includes(context.serviceId);
  if (!coversService) return false;

  const { startDate, endDate, startTime, endTime } = config;
  if (startDate && context.date < startDate) return false;
  if (endDate && context.date > endDate) return false;

  switch (promotion.kind) {
    case "primeira-visita":
      return context.isFirstVisit;
    case "oferta-por-periodo":
      return Boolean(startDate && endDate);
    case "horario-tranquilo":
      if (!startTime || !endTime) return false;
      return (
        config.weekdays.includes(weekdayOf(context.date)) &&
        context.time >= startTime &&
        context.time < endTime
      );
  }
}

// Valor do desconto em kwanzas inteiros, nunca negativo nem acima do preço.
export function calculateDiscount(price: number, percent: number): number {
  return Math.max(0, Math.min(price, Math.round((price * percent) / 100)));
}

// Aplica só a promoção que dá maior desconto; nunca soma descontos.
export function calculatePrice(context: PriceContext, promotions: PublishedPromotion[]): PriceResult {
  let best: { promotion: PublishedPromotion; amount: number } | null = null;

  for (const promotion of promotions) {
    if (!isPromotionApplicable(promotion, context)) continue;
    const amount = calculateDiscount(context.price, promotion.config.discountPercent);
    if (amount === 0) continue;
    if (!best || amount > best.amount) best = { promotion, amount };
  }

  if (!best) {
    return { originalPrice: context.price, discountAmount: 0, total: context.price, promotion: null };
  }

  return {
    originalPrice: context.price,
    discountAmount: best.amount,
    total: context.price - best.amount,
    promotion: {
      id: best.promotion.id,
      title: best.promotion.title,
      discountPercent: best.promotion.config.discountPercent,
    },
  };
}
