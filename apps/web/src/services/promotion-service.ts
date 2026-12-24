import type { PromotionKind, PublishedPromotion } from "@/types/promotion";

// Persistência temporária no browser. Quando existir API, só este ficheiro muda.
const STORAGE_KEY = "tukwenda:promocoes";
const CHANGE_EVENT = "tukwenda:promocoes-alteradas";

const KINDS: PromotionKind[] = ["primeira-visita", "oferta-por-periodo", "horario-tranquilo"];

const isTextOrNull = (value: unknown) => value === null || typeof value === "string";

// O localStorage é editável e pode vir de versões antigas: valida o formato completo.
function isPublishedPromotion(value: unknown): value is PublishedPromotion {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Partial<PublishedPromotion>;
  const config = item.config;
  if (typeof config !== "object" || config === null) return false;
  return (
    typeof item.id === "string" &&
    KINDS.includes(item.kind as PromotionKind) &&
    typeof item.title === "string" &&
    (item.state === "ativa" || item.state === "pausada") &&
    Number.isFinite(config.discountPercent) &&
    (config.serviceIds === "todos" ||
      (Array.isArray(config.serviceIds) && config.serviceIds.every((id) => typeof id === "string"))) &&
    isTextOrNull(config.startDate) &&
    isTextOrNull(config.endDate) &&
    isTextOrNull(config.startTime) &&
    isTextOrNull(config.endTime) &&
    typeof config.message === "string" &&
    Array.isArray(config.weekdays) &&
    config.weekdays.every((day) => Number.isInteger(day) && day >= 0 && day <= 6)
  );
}

// Texto guardado, usado como "snapshot" estável pelo useSyncExternalStore.
export const EMPTY_PROMOTIONS_SNAPSHOT = "[]";

export function getPromotionsSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_PROMOTIONS_SNAPSHOT;
  } catch {
    return EMPTY_PROMOTIONS_SNAPSHOT;
  }
}

export function parsePublishedPromotions(snapshot: string): PublishedPromotion[] {
  try {
    const parsed: unknown = JSON.parse(snapshot);
    return Array.isArray(parsed) ? parsed.filter(isPublishedPromotion) : [];
  } catch {
    return [];
  }
}

// Avisa quando as promoções mudam: noutro separador ("storage") ou neste (evento próprio).
export function subscribeToPromotions(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

// Devolve false se não foi possível guardar (quota cheia ou modo privado).
export function savePublishedPromotions(promotions: PublishedPromotion[]): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(promotions));
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}
