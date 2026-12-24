import type { PublishedPromotion } from "@/types/promotion";

// Persistência temporária no browser. Quando existir API, só este ficheiro muda.
const STORAGE_KEY = "tukwenda:promocoes";

function isPublishedPromotion(value: unknown): value is PublishedPromotion {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Partial<PublishedPromotion>;
  const config = item.config;
  return (
    typeof item.id === "string" &&
    typeof item.kind === "string" &&
    typeof item.title === "string" &&
    (item.state === "ativa" || item.state === "pausada") &&
    typeof config === "object" &&
    config !== null &&
    typeof config.discountPercent === "number" &&
    (config.serviceIds === "todos" || Array.isArray(config.serviceIds)) &&
    Array.isArray(config.weekdays)
  );
}

export function loadPublishedPromotions(): PublishedPromotion[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isPublishedPromotion) : [];
  } catch {
    return [];
  }
}

// Devolve false se não foi possível guardar (quota cheia ou modo privado).
export function savePublishedPromotions(promotions: PublishedPromotion[]): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(promotions));
    return true;
  } catch {
    return false;
  }
}
