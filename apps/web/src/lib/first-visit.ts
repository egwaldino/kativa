import { clientsWithPreviousBookings } from "@/lib/mock-data/client-history";

const LOCAL_PHONE_LENGTH = 9;

// Só dígitos, sem o indicativo +244.
export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === LOCAL_PHONE_LENGTH + 3 && digits.startsWith("244") ? digits.slice(3) : digits;
}

// Com o telefone incompleto ainda não sabemos: só é primeira visita com um número completo sem histórico.
export function isFirstVisit(phone: string): boolean {
  const normalized = normalizePhone(phone);
  return normalized.length === LOCAL_PHONE_LENGTH && !clientsWithPreviousBookings.includes(normalized);
}
