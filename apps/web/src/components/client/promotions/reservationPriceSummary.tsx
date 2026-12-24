import { formatKwanzas } from "@/lib/format-money";
import type { ReservationPriceSummaryProps } from "@/types/client-booking";

// Valores da reserva: preço, promoção usada, desconto e total.
export function ReservationPriceSummary({ reservation }: ReservationPriceSummaryProps) {
  const { promotion, originalPrice, discountAmount, total } = reservation;

  if (!promotion) {
    return (
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-[#7f74ff]">Pagas no local</p>
        <span className="shrink-0 text-sm font-bold">AOA {formatKwanzas(total)}</span>
      </div>
    );
  }

  return (
    <div className="mt-5 space-y-2 border-t border-neutral-600 pt-4 text-xs">
      <div className="flex items-center justify-between gap-3">
        <span className="text-neutral-300">Preço</span>
        <span>AOA {formatKwanzas(originalPrice)}</span>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="min-w-0 text-neutral-300">
          Promoção: {promotion.title} ({promotion.discountPercent}%)
        </span>
        <span className="shrink-0 text-[#9b91ff]">−AOA {formatKwanzas(discountAmount)}</span>
      </div>
      <div className="flex items-center justify-between gap-3 pt-1">
        <p className="text-sm font-bold text-[#7f74ff]">Total</p>
        <span className="shrink-0 text-sm font-bold">AOA {formatKwanzas(total)}</span>
      </div>
      <p className="text-[11px] text-neutral-400">Pagas diretamente no local.</p>
    </div>
  );
}
