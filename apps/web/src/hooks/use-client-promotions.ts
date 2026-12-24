"use client";

import { describeCondition } from "@/lib/promotion-format";
import { calculatePrice, getPromotionStatus, todayInLuanda } from "@/lib/promotion-pricing";
import { usePublishedPromotions } from "./use-published-promotions";
import type { ClientBookingService } from "@/types/client-booking";
import type { ClientServiceOffer, PriceResult, PublishedPromotion } from "@/types/promotion";

const coversService = (promotion: PublishedPromotion, serviceId: string) =>
  promotion.config.serviceIds === "todos" || promotion.config.serviceIds.includes(serviceId);

// Promoções para a página do cliente. Sem promoções ativas, tudo devolve "sem desconto".
export function useClientPromotions() {
  const { promotions, isLoaded } = usePublishedPromotions();
  const today = isLoaded ? todayInLuanda() : "";
  const activePromotions = promotions.filter((promotion) => getPromotionStatus(promotion, today) === "ativa");

  // Preço de um serviço numa data e hora. A primeira visita só conta quando o telefone já a confirma.
  function priceFor(service: ClientBookingService, date: string, time: string, isFirstVisit: boolean): PriceResult {
    return calculatePrice(
      { serviceId: service.id, price: service.price, date, time, isFirstVisit },
      activePromotions,
    );
  }

  // Percentagem de desconto de cada horário do dia (0 = sem desconto).
  function slotDiscounts(service: ClientBookingService, date: string, times: string[]): Record<string, number> {
    return Object.fromEntries(
      times.map((time) => [time, priceFor(service, date, time, false).promotion?.discountPercent ?? 0]),
    );
  }

  // Antes de haver hora, só as ofertas por período (hoje, ou na data escolhida) têm preço certo.
  // As restantes aparecem como nota com a sua condição.
  function offerFor(service: ClientBookingService, date: string = today): ClientServiceOffer {
    const covering = activePromotions.filter((promotion) => coversService(promotion, service.id));
    const periodOffers = covering.filter((promotion) => promotion.kind === "oferta-por-periodo");
    const conditional = covering.filter((promotion) => promotion.kind !== "oferta-por-periodo");
    return {
      price: calculatePrice(
        { serviceId: service.id, price: service.price, date, time: "00:00", isFirstVisit: false },
        periodOffers,
      ),
      notes: conditional.map(
        (promotion) => `${promotion.config.discountPercent}% · ${describeCondition(promotion.kind, promotion.config)}`,
      ),
    };
  }

  return { isLoaded, activePromotions, priceFor, slotDiscounts, offerFor };
}
