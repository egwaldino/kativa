import type { IconType } from "react-icons";
import {
  FiCalendar,
  FiCheck,
  FiClock,
  FiGift,
  FiHeart,
  FiPlus,
  FiStar,
  FiTag,
  FiUsers,
} from "react-icons/fi";
import { DashboardSidebar } from "@/components/admin/dashboard/dashboardSidebar";
import type { PromotionIcon, PromotionsScreenProps } from "@/types/promotion";

const icons: Record<PromotionIcon, IconType> = {
  heart: FiHeart,
  calendar: FiCalendar,
  star: FiStar,
  tag: FiTag,
  gift: FiGift,
  clock: FiClock,
  users: FiUsers,
};

export function PromotionsScreen({
  promotions,
  categories,
  selectedCategory,
  activeIds,
  availableCount,
  activeCount,
  categoryCount,
  onSelectCategory,
  onTogglePromotion,
}: PromotionsScreenProps) {
  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-black text-white">
      <DashboardSidebar section="promocoes" />
      <main className="booking-scrollbar h-dvh min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-clip px-3 py-4 sm:px-6 sm:py-5 lg:px-7 lg:py-7">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6 sm:gap-5">
          <div className="min-w-0">
            <p className="text-sm text-neutral-500">Ferramentas de crescimento</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Promoções</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">
              Escolhe entre as campanhas pré-criadas pela TUKWENDA e ativa as que fazem sentido para o teu
              estabelecimento.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-neutral-400">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#B6FF00]" />
            Biblioteca da plataforma
          </span>
        </header>

        <section aria-label="Resumo das promoções" className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
            <p className="text-xs text-neutral-500">Promoções disponíveis</p>
            <p className="mt-2 text-2xl font-semibold">{String(availableCount).padStart(2, "0")}</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
            <p className="text-xs text-neutral-500">Ativas no teu estabelecimento</p>
            <p className="mt-2 text-2xl font-semibold text-[#B6FF00]">{String(activeCount).padStart(2, "0")}</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
            <p className="text-xs text-neutral-500">Categorias</p>
            <p className="mt-2 text-2xl font-semibold">{String(categoryCount).padStart(2, "0")}</p>
          </article>
        </section>

        <div className="mb-4 mt-7">
          <h2 className="text-base font-semibold">Biblioteca de campanhas</h2>
          <p className="mt-1 text-xs text-neutral-500">Pré-criadas pela TUKWENDA, prontas a ativar.</p>
        </div>

        <div role="group" aria-label="Filtrar promoções por categoria" className="mb-4 flex flex-wrap gap-2">
          {categories.map((category) => {
            const selected = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => onSelectCategory(category)}
                className={`h-9 touch-manipulation cursor-pointer rounded-full px-4 text-xs font-medium transition ${selected ? "bg-[#B6FF00] text-black" : "border border-white/10 text-neutral-400 hover:bg-white/[0.06] hover:text-white"}`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <section aria-label="Campanhas pré-criadas" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {promotions.map((promotion) => {
            const Icon = icons[promotion.icon];
            const active = activeIds.includes(promotion.id);
            return (
              <article
                key={promotion.id}
                className={`flex min-h-68 flex-col rounded-2xl border p-4 sm:p-5 ${active ? "border-[#B6FF00]/40 bg-[#11130a]" : "border-white/10 bg-[#111111]"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-xl ${active ? "bg-[#B6FF00] text-black" : "bg-white/[0.06] text-neutral-300"}`}
                    >
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
                        {promotion.category}
                      </p>
                      <h3 id={`promotion-${promotion.id}-title`} className="mt-0.5 text-base font-semibold">
                        {promotion.title}
                      </h3>
                    </div>
                  </div>
                  {promotion.popular && (
                    <span className="shrink-0 rounded-full bg-white/[0.08] px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-neutral-200">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-4 text-xs leading-5 text-neutral-400">{promotion.description}</p>
                <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/40 p-3">
                  <p className="text-xs font-semibold text-neutral-100">{promotion.offer}</p>
                  <p className="mt-1 text-[10px] leading-4 text-neutral-500">{promotion.detail}</p>
                </div>
                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-describedby={`promotion-${promotion.id}-title`}
                    onClick={() => onTogglePromotion(promotion.id)}
                    className={`inline-flex h-10 w-full touch-manipulation cursor-pointer items-center justify-center gap-2 rounded-lg text-xs font-semibold transition sm:text-sm ${active ? "bg-[#B6FF00] text-black hover:bg-[#c8ff3d]" : "bg-white text-black hover:bg-neutral-200"}`}
                  >
                    {active ? (
                      <FiCheck aria-hidden="true" className="size-4" />
                    ) : (
                      <FiPlus aria-hidden="true" className="size-4" />
                    )}
                    {active ? "Ativa" : "Ativar"}
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        <aside className="mt-4 rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#B6FF00]/10 text-[#B6FF00]">
              <FiGift aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h2 className="text-sm font-semibold">Como funcionam estas ofertas</h2>
              <p className="mt-1 max-w-3xl text-xs leading-5 text-neutral-400">
                A TUKWENDA fornece o modelo; tu escolhes os serviços, as datas e as condições. O cliente paga
                diretamente no local — não há pagamento online nesta experiência.
              </p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
