import { FiTag } from "react-icons/fi";
import { describeCondition } from "@/lib/promotion-format";
import type { PromotionsBannerProps } from "@/types/client-booking";

// Promoções ativas e as suas condições. Sem promoções, não mostra nada.
export function PromotionsBanner({ promotions }: PromotionsBannerProps) {
  if (promotions.length === 0) return null;

  return (
    <section aria-label="Promoções ativas" className="px-4.5 pb-5">
      <ul className="space-y-2">
        {promotions.map((promotion) => (
          <li key={promotion.id} className="flex items-start gap-3 rounded-[13px] bg-[#262626] px-4 py-3">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-[#5b4eff]/25 text-[#9b91ff]">
              <FiTag aria-hidden="true" className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold">
                {promotion.title} <span className="text-[#9b91ff]">· {promotion.config.discountPercent}% de desconto</span>
              </p>
              <p className="mt-0.5 text-xs text-neutral-300">{describeCondition(promotion.kind, promotion.config)}</p>
              {promotion.config.message && (
                <p className="mt-1 text-xs text-neutral-400">{promotion.config.message}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
