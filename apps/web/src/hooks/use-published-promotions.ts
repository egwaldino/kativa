"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  EMPTY_PROMOTIONS_SNAPSHOT,
  getPromotionsSnapshot,
  parsePublishedPromotions,
  subscribeToPromotions,
} from "@/services/promotion-service";

const subscribeToNothing = () => () => {};

// Promoções publicadas, sempre atualizadas (também entre separadores).
// No servidor devolve lista vazia e isLoaded=false; no browser, os dados reais.
export function usePublishedPromotions() {
  const snapshot = useSyncExternalStore(
    subscribeToPromotions,
    getPromotionsSnapshot,
    () => EMPTY_PROMOTIONS_SNAPSHOT,
  );
  const isLoaded = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const promotions = useMemo(() => parsePublishedPromotions(snapshot), [snapshot]);

  return { promotions, isLoaded };
}
