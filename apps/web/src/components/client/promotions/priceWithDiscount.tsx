import { formatKwanzas } from "@/lib/format-money";
import type { PriceWithDiscountProps } from "@/types/client-booking";

// Preço do serviço. Com desconto, mostra o original riscado e o total ao lado.
export function PriceWithDiscount({ original, total, className = "" }: PriceWithDiscountProps) {
  if (total >= original) {
    return <span className={className}>AOA {formatKwanzas(original)}</span>;
  }

  return (
    <span className={className}>
      <span className="sr-only">Preço original </span>
      <span className="mr-1.5 font-normal text-neutral-500 line-through">AOA {formatKwanzas(original)}</span>
      <span className="sr-only">, com desconto </span>
      AOA {formatKwanzas(total)}
    </span>
  );
}
