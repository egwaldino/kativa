import {
  FiArrowUpRight,
  FiCalendar,
  FiGift,
  FiHeart,
  FiStar,
  FiTag,
} from "react-icons/fi";
import { SuperAdminShell } from "./superAdminShell";
import { PlansPromotionsNav } from "./plansPromotionsNav";

const campaigns = [
  {
    category: "Primeira visita",
    title: "Boas-vindas TUKWENDA",
    description:
      "Uma oferta simples para incentivar clientes novos a marcar o primeiro serviço.",
    offer: "10% de desconto",
    detail: "No primeiro serviço",
    icon: FiHeart,
    tone: "lime",
  },
  {
    category: "Sazonal",
    title: "Semana especial",
    description:
      "Uma campanha pronta para destacar serviços durante uma semana escolhida.",
    offer: "Oferta por período",
    detail: "Datas definidas pelo estabelecimento",
    icon: FiCalendar,
    tone: "neutral",
  },
  {
    category: "Fidelização",
    title: "Cliente de volta",
    description:
      "Um benefício para convidar clientes recorrentes a regressar ao estabelecimento.",
    offer: "Benefício na próxima visita",
    detail: "Aplicável após uma reserva concluída",
    icon: FiStar,
    tone: "neutral",
  },
  {
    category: "Pacote de serviços",
    title: "Combina e poupa",
    description:
      "Junta dois serviços numa proposta de valor criada pelo próprio estabelecimento.",
    offer: "Preço de pacote",
    detail: "Serviços escolhidos pelo estabelecimento",
    icon: FiTag,
    tone: "neutral",
  },
];

export function SuperAdminPromotionsScreen() {
  return (
    <SuperAdminShell section="promotions">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-neutral-500">Ferramentas de crescimento</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Promoções
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">
            Cria modelos de campanha para os estabelecimentos adaptarem e
            oferecerem aos seus clientes.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-neutral-400">
          <span className="size-1.5 rounded-full bg-[#B6FF00]" />
          Biblioteca da plataforma
        </span>
      </header>
      <PlansPromotionsNav current="promotions" />

      <section
        aria-label="Resumo das promoções"
        className="grid gap-3 sm:grid-cols-3">
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <p className="text-xs text-neutral-500">Modelos preparados</p>
          <p className="mt-2 text-2xl font-semibold">04</p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <p className="text-xs text-neutral-500">Categorias</p>
          <p className="mt-2 text-2xl font-semibold">04</p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <p className="text-xs text-neutral-500">Pagamento</p>
          <p className="mt-2 text-sm font-medium text-neutral-200">
            Direto no estabelecimento
          </p>
        </article>
      </section>

      <div className="mb-4 mt-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Biblioteca de campanhas</h2>
          <p className="mt-1 text-xs text-neutral-500">
            Modelos que poderão ser ativados e personalizados pelos
            estabelecimentos.
          </p>
        </div>
        <span className="text-xs text-neutral-500">
          Pré-criadas pela TUKWENDA
        </span>
      </div>

      <section
        aria-label="Campanhas pré-criadas"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {campaigns.map((campaign) => {
          const Icon = campaign.icon;
          const featured = campaign.tone === "lime";
          return (
            <article
              key={campaign.title}
              className={`flex min-h-68 flex-col rounded-2xl border p-4 sm:p-5 ${featured ? "border-[#B6FF00]/40 bg-[#11130a]" : "border-white/10 bg-[#111111]"}`}>
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`grid size-10 place-items-center rounded-xl ${featured ? "bg-[#B6FF00] text-black" : "bg-white/[0.06] text-neutral-300"}`}>
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                {featured && (
                  <span className="rounded-full bg-[#B6FF00] px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-black">
                    Popular
                  </span>
                )}
              </div>
              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
                {campaign.category}
              </p>
              <h3 className="mt-1 text-base font-semibold">{campaign.title}</h3>
              <p className="mt-2 text-xs leading-5 text-neutral-400">
                {campaign.description}
              </p>
              <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/40 p-3">
                <p className="text-xs font-semibold text-neutral-100">
                  {campaign.offer}
                </p>
                <p className="mt-1 text-[10px] leading-4 text-neutral-500">
                  {campaign.detail}
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-[10px] text-neutral-500">
                <span>Modelo editável</span>
                <FiArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-neutral-400"
                />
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
            <h2 className="text-sm font-semibold">
              Como funcionam estas ofertas
            </h2>
            <p className="mt-1 max-w-3xl text-xs leading-5 text-neutral-400">
              A TUKWENDA fornece o modelo; cada estabelecimento escolhe os
              serviços, as datas e as condições. O cliente paga diretamente no
              local — não há pagamento online nesta experiência.
            </p>
          </div>
        </div>
      </aside>
    </SuperAdminShell>
  );
}
