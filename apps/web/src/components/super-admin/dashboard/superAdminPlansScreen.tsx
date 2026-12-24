import { FiCheck, FiLayers, FiLock, FiUsers } from "react-icons/fi";
import { SuperAdminShell } from "./superAdminShell";
import { PlansPromotionsNav } from "./plansPromotionsNav";

const plans = [
  {
    name: "Presença",
    label: "O essencial para começar",
    status: "Estrutura base",
    icon: FiLayers,
    featured: false,
    features: [
      "Página pública do estabelecimento",
      "Catálogo de serviços",
      "Reservas e agenda",
      "Perfil e contactos",
    ],
  },
  {
    name: "Gestão",
    label: "Mais ferramentas para crescer",
    status: "Em preparação",
    icon: FiUsers,
    featured: true,
    features: [
      "Tudo do plano Presença",
      "Promoções pré-criadas",
      "Gestão de clientes",
      "Indicadores de atividade",
    ],
  },
  {
    name: "Escala",
    label: "Para operações em expansão",
    status: "Planeado",
    icon: FiLock,
    featured: false,
    features: [
      "Tudo do plano Gestão",
      "Vários estabelecimentos",
      "Acessos por função",
      "Relatórios avançados",
    ],
  },
];

export function SuperAdminPlansScreen() {
  return (
    <SuperAdminShell section="plans">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-neutral-500">Modelo comercial</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Planos
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">
            Define como as ferramentas TUKWENDA ficam organizadas para cada
            estabelecimento.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-neutral-400">
          <span className="size-1.5 rounded-full bg-[#B6FF00]" />
          Estrutura em demonstração
        </span>
      </header>
      <PlansPromotionsNav current="plans" />

      <section
        aria-label="Planos da plataforma"
        className="grid gap-4 xl:grid-cols-3">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <article
              key={plan.name}
              className={`relative flex min-h-90 flex-col overflow-hidden rounded-2xl border p-5 sm:p-6 ${plan.featured ? "border-[#B6FF00]/60 bg-[#11130a]" : "border-white/10 bg-[#111111]"}`}>
              {plan.featured && (
                <div className="absolute right-4 top-4 rounded-full bg-[#B6FF00] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-black">
                  Em destaque
                </div>
              )}
              <span
                className={`grid size-10 place-items-center rounded-xl ${plan.featured ? "bg-[#B6FF00] text-black" : "bg-white/[0.06] text-neutral-300"}`}>
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-neutral-500">
                Plano
              </p>
              <h2 className="mt-1 text-2xl font-semibold">{plan.name}</h2>
              <p className="mt-2 text-sm text-neutral-400">{plan.label}</p>
              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                  Inclui
                </p>
                <ul className="mt-3 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-neutral-300">
                      <FiCheck
                        aria-hidden="true"
                        className={`mt-0.5 size-4 shrink-0 ${plan.featured ? "text-[#B6FF00]" : "text-neutral-500"}`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-neutral-500">Estado</span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${plan.featured ? "bg-[#B6FF00] text-black" : "bg-white/[0.07] text-neutral-300"}`}>
                    {plan.status}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="mt-4 rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#B6FF00]/10 text-[#B6FF00]">
            <FiLock aria-hidden="true" className="size-4" />
          </span>
          <div>
            <h2 className="text-sm font-semibold">Preços e subscrições</h2>
            <p className="mt-1 max-w-3xl text-xs leading-5 text-neutral-400">
              A estrutura visual dos planos está preparada. Os preços, limites e
              cobrança ficam por definir antes de qualquer plano ser
              disponibilizado aos estabelecimentos.
            </p>
          </div>
        </div>
      </section>
    </SuperAdminShell>
  );
}
