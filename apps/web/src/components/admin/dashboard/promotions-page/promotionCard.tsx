import type { IconType } from "react-icons";
import {
  FiCalendar,
  FiClock,
  FiEdit2,
  FiGift,
  FiHeart,
  FiPlus,
  FiPower,
  FiStar,
  FiTag,
  FiUsers,
} from "react-icons/fi";
import { describePromotion, describeServices } from "@/lib/promotion-format";
import type { PromotionCardProps, PromotionIcon, PromotionItemStatus } from "@/types/promotion";

const icons: Record<PromotionIcon, IconType> = {
  heart: FiHeart,
  calendar: FiCalendar,
  star: FiStar,
  tag: FiTag,
  gift: FiGift,
  clock: FiClock,
  users: FiUsers,
};

const statusBadges: Record<Exclude<PromotionItemStatus, "inativa" | "ativa">, { label: string; className: string }> = {
  pausada: { label: "Desativada", className: "bg-amber-500/15 text-amber-300" },
  terminada: { label: "Terminada", className: "bg-white/[0.08] text-neutral-400" },
  "em-breve": { label: "Em breve", className: "border border-dashed border-white/20 text-neutral-400" },
};

const secondaryButton =
  "inline-flex h-10 flex-1 touch-manipulation cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 text-xs font-semibold text-neutral-100 transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent sm:text-sm";

export function PromotionCard({
  item,
  services,
  disabled,
  onActivate,
  onDeactivate,
  onReactivate,
}: PromotionCardProps) {
  const { template, published, status } = item;
  const Icon = icons[template.icon];
  const isLive = status === "ativa";
  // A promoção ativa não leva etiqueta: o cartão aceso (borda e ícone em lima) já a distingue.
  const badge = status === "inativa" || status === "ativa" ? null : statusBadges[status];

  return (
    <article
      className={`flex min-h-68 flex-col rounded-2xl border p-4 sm:p-5 ${isLive ? "border-[#B6FF00]/40 bg-[#11130a]" : "border-white/10 bg-[#111111]"} ${status === "em-breve" ? "opacity-70" : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`grid size-10 shrink-0 place-items-center rounded-xl ${isLive ? "bg-[#B6FF00] text-black" : "bg-white/[0.06] text-neutral-300"}`}
          >
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
              {template.category}
            </p>
            <h3 id={`promotion-${template.id}-title`} className="mt-0.5 text-base font-semibold">
              {template.title}
            </h3>
          </div>
        </div>
        {badge ? (
          <span className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold uppercase tracking-wide ${badge.className}`}>
            {badge.label}
          </span>
        ) : (
          template.popular &&
          status === "inativa" && (
            <span className="shrink-0 rounded-full bg-white/[0.08] px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-neutral-200">
              Popular
            </span>
          )
        )}
      </div>

      <p className="mt-4 text-xs leading-5 text-neutral-400">{template.description}</p>

      <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/40 p-3">
        {published && template.kind ? (
          <>
            <p className="text-xs font-semibold text-neutral-100">{describePromotion(template.kind, published.config)}</p>
            <p className="mt-1 text-[10px] leading-4 text-neutral-500">{describeServices(published.config, services)}</p>
          </>
        ) : (
          <>
            <p className="text-xs font-semibold text-neutral-100">{template.offer}</p>
            <p className="mt-1 text-[10px] leading-4 text-neutral-500">{template.detail}</p>
          </>
        )}
      </div>

      {status !== "em-breve" && (
        <div className="mt-auto flex gap-2 pt-4">
          {published ? (
            <>
              <button
                type="button"
                disabled={disabled}
                aria-describedby={`promotion-${template.id}-title`}
                onClick={() => onActivate(template.id)}
                className={secondaryButton}
              >
                <FiEdit2 aria-hidden="true" className="size-4" />
                Editar
              </button>
              {status === "pausada" ? (
                <button
                  type="button"
                  disabled={disabled}
                  aria-describedby={`promotion-${template.id}-title`}
                  onClick={() => onReactivate(template.id)}
                  className={secondaryButton}
                >
                  <FiPower aria-hidden="true" className="size-4" />
                  Ativar
                </button>
              ) : (
                <button
                  type="button"
                  disabled={disabled || status === "terminada"}
                  aria-describedby={`promotion-${template.id}-title`}
                  onClick={() => onDeactivate(template.id)}
                  className={`${secondaryButton} hover:border-red-400/40 hover:text-red-300`}
                >
                  <FiPower aria-hidden="true" className="size-4" />
                  Desativar
                </button>
              )}
            </>
          ) : (
            <button
              type="button"
              disabled={disabled}
              aria-describedby={`promotion-${template.id}-title`}
              onClick={() => onActivate(template.id)}
              className="inline-flex h-10 w-full touch-manipulation cursor-pointer items-center justify-center gap-2 rounded-lg bg-white text-xs font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              <FiPlus aria-hidden="true" className="size-4" />
              Ativar
            </button>
          )}
        </div>
      )}
    </article>
  );
}
