import { FiTag } from "react-icons/fi";
import { formatKwanzas } from "@/lib/format-money";
import { formValuesToConfig } from "@/lib/promotion-form";
import { describeCondition, describeServices } from "@/lib/promotion-format";
import { calculateDiscount } from "@/lib/promotion-pricing";
import type { PromotionPreviewProps } from "@/types/promotion";

// Mostra como a promoção vai aparecer ao cliente, com os valores atuais do formulário.
export function PromotionPreview({ kind, title, values, services }: PromotionPreviewProps) {
  const config = formValuesToConfig(kind, values);
  const percent = config.discountPercent;
  const validPercent = Number.isInteger(percent) && percent >= 1 && percent <= 100;
  const example = (values.allServices ? services : services.filter((s) => values.serviceIds.includes(s.id)))[0];

  return (
    <section aria-label="Pré-visualização para o cliente" className="rounded-2xl border border-[#B6FF00]/30 bg-[#11130a] p-4">
      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
        O que o cliente vai ver
      </p>
      <div className="mt-3 flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#B6FF00] text-black">
          <FiTag aria-hidden="true" className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-0.5 text-xs text-[#B6FF00]">
            {validPercent ? `${percent}% de desconto` : "Desconto por definir"}
            {" · "}
            {describeServices(config, services)}
          </p>
          <p className="mt-1 text-xs text-neutral-400">{describeCondition(kind, config)}</p>
        </div>
      </div>
      {config.message && <p className="mt-3 text-xs leading-5 text-neutral-300">“{config.message}”</p>}
      {example && validPercent && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-black/40 p-3">
          <span className="min-w-0 truncate text-xs text-neutral-300">{example.name}</span>
          <span className="shrink-0 text-sm">
            <span className="mr-2 text-xs text-neutral-500 line-through">AOA {formatKwanzas(example.price)}</span>
            <span className="font-semibold">AOA {formatKwanzas(example.price - calculateDiscount(example.price, percent))}</span>
          </span>
        </div>
      )}
      <p className="mt-3 text-[10px] text-neutral-500">Pagas diretamente no local.</p>
    </section>
  );
}
