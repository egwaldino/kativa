import type { PriceResult } from "@/types/promotion";

// Reserva confirmada. Guarda os valores do momento: se a promoção mudar depois, a reserva não muda.
export type Reservation = {
  serviceId: string;
  serviceName: string;
  durationMinutes: number;
  date: string; // "AAAA-MM-DD", hora de Luanda
  time: string; // "HH:mm"
  customerName: string;
  customerPhone: string;
  originalPrice: number;
  discountAmount: number;
  total: number;
  promotion: PriceResult["promotion"];
};
