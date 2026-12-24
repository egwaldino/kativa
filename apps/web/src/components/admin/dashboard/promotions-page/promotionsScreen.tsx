import { FiGift } from "react-icons/fi";
import { DashboardSidebar } from "@/components/admin/dashboard/dashboardSidebar";
import { PromotionCard } from "./promotionCard";
import { PromotionFormModal } from "./promotionFormModal";
import type { PromotionsScreenProps } from "@/types/promotion";

export function PromotionsScreen({
  items,
  categories,
  selectedCategory,
  isLoaded,
  services,
  summary,
  editor,
  listError,
  onSelectCategory,
  onOpenEditor,
  onCloseEditor,
  onChangeField,
  onSubmit,
  onDeactivate,
  onReactivate,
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
              Escolhe entre as campanhas pré-criadas pela TUKWENDA, ajusta as condições e publica as que fazem
              sentido para o teu estabelecimento.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-neutral-400">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#B6FF00]" />
            Biblioteca da plataforma
          </span>
        </header>

        <section aria-label="Resumo das promoções" className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
            <p className="text-xs text-neutral-500">Disponíveis para ativar</p>
            <p className="mt-2 text-2xl font-semibold">{String(summary.available).padStart(2, "0")}</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
            <p className="text-xs text-neutral-500">Ativas no teu estabelecimento</p>
            <p className="mt-2 text-2xl font-semibold text-[#B6FF00]">{String(summary.active).padStart(2, "0")}</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
            <p className="text-xs text-neutral-500">Em breve</p>
            <p className="mt-2 text-2xl font-semibold">{String(summary.comingSoon).padStart(2, "0")}</p>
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

        {listError && (
          <p role="alert" className="mb-4 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {listError}
          </p>
        )}

        <section aria-label="Campanhas pré-criadas" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <PromotionCard
              key={item.template.id}
              item={item}
              services={services}
              disabled={!isLoaded}
              onActivate={onOpenEditor}
              onDeactivate={onDeactivate}
              onReactivate={onReactivate}
            />
          ))}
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
      {editor && (
        <PromotionFormModal
          editor={editor}
          services={services}
          onCloseEditor={onCloseEditor}
          onChangeField={onChangeField}
          onSubmit={onSubmit}
        />
      )}
    </div>
  );
}
