import Link from "next/link";
import {
  FiActivity,
  FiArrowDownRight,
  FiArrowUpRight,
  FiBriefcase,
  FiCalendar,
  FiChevronDown,
  FiCircle,
  FiCommand,
  FiMessageCircle,
  FiUsers,
} from "react-icons/fi";
import { SuperAdminShell } from "./superAdminShell";

const metrics = [
  {
    label: "Estabelecimentos ativos",
    value: "128",
    change: "+12 este mês",
    direction: "up" as const,
    icon: FiBriefcase,
  },
  {
    label: "Reservas na plataforma",
    value: "3.842",
    change: "+8,4% vs. mês anterior",
    direction: "up" as const,
    icon: FiCalendar,
  },
  {
    label: "Novos clientes",
    value: "956",
    change: "+5,2% vs. mês anterior",
    direction: "up" as const,
    icon: FiUsers,
  },
  {
    label: "Pedidos por analisar",
    value: "07",
    change: "3 precisam de atenção",
    direction: "down" as const,
    icon: FiActivity,
  },
];

const chartBars = [
  { day: "Seg", value: 42 },
  { day: "Ter", value: 68 },
  { day: "Qua", value: 51 },
  { day: "Qui", value: 84 },
  { day: "Sex", value: 62 },
  { day: "Sáb", value: 96 },
  { day: "Dom", value: 35 },
];

const establishments = [
  {
    initials: "CN",
    name: "Castellino Nails",
    category: "Beleza · Luanda",
    bookings: "248",
    status: "Ativo",
  },
  {
    initials: "LC",
    name: "Luanda Care Studio",
    category: "Estética · Luanda",
    bookings: "186",
    status: "Ativo",
  },
  {
    initials: "BM",
    name: "Barbearia Muxima",
    category: "Barbearia · Talatona",
    bookings: "104",
    status: "A analisar",
  },
  {
    initials: "SK",
    name: "Studio Kalu",
    category: "Beleza · Benguela",
    bookings: "92",
    status: "Ativo",
  },
];

function MetricCard({ metric }: { metric: (typeof metrics)[number] }) {
  const Icon = metric.icon;
  const TrendIcon =
    metric.direction === "up" ? FiArrowUpRight : FiArrowDownRight;

  return (
    <article className="rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium text-neutral-400 sm:text-sm">
          {metric.label}
        </p>
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-neutral-300">
          <Icon aria-hidden="true" className="size-4" />
        </span>
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-white">
        {metric.value}
      </p>
      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-neutral-400">
        <TrendIcon aria-hidden="true" className="size-3.5 text-[#B6FF00]" />
        {metric.change}
      </p>
    </article>
  );
}

export function SuperAdminDashboardScreen() {
  return (
    <SuperAdminShell section="overview">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-neutral-500">Painel de controlo</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Visão geral
          </h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden h-10 items-center gap-2 rounded-xl border border-white/10 px-3 text-xs text-neutral-400 sm:flex">
            <FiCommand aria-hidden="true" className="size-3.5" />
            Ambiente de demonstração
          </div>
          <button
            type="button"
            className="flex h-10 items-center gap-2 rounded-xl border border-white/10 px-3 text-xs font-medium text-neutral-300 transition hover:bg-white/[0.06] sm:px-4 sm:text-sm">
            Últimos 30 dias
            <FiChevronDown aria-hidden="true" className="size-4" />
          </button>
        </div>
      </header>

      <section
        aria-label="Indicadores da plataforma"
        className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4 xl:gap-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.8fr)]">
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-white sm:text-base">
                Atividade de reservas
              </h2>
              <p className="mt-1 text-xs text-neutral-500">
                Volume diário agregado na plataforma
              </p>
            </div>
            <span className="rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] text-neutral-400">
              Esta semana
            </span>
          </div>
          <div className="mt-6 grid h-44 grid-cols-7 items-end gap-2 border-b border-white/10 px-1 sm:gap-4 sm:px-3">
            {chartBars.map((bar) => (
              <div
                key={bar.day}
                className="flex h-full flex-col items-center justify-end gap-2">
                <div className="flex h-full w-full items-end">
                  <div
                    className={`w-full rounded-t-md ${bar.value === 96 ? "bg-[#B6FF00]" : "bg-white/[0.14]"}`}
                    style={{ height: `${bar.value}%` }}
                  />
                </div>
                <span className="pb-2 text-[10px] text-neutral-500 sm:text-xs">
                  {bar.day}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-neutral-500">
            Dados de demonstração · valores ilustrativos
          </p>
        </article>

        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-white sm:text-base">
                Notificações
              </h2>
              <p className="mt-1 text-xs text-neutral-500">
                Novidades da plataforma e pedidos de suporte
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-xl bg-[#B6FF00] text-xs font-bold text-black">
              02
            </span>
          </div>
          <div className="mt-5 space-y-3">
            <Link
              href="/admin/dashboard/estabelecimentos/castellino"
              className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/40 p-3 transition hover:border-[#B6FF00]/20 hover:bg-white/[0.025]">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-neutral-300">
                <FiBriefcase aria-hidden="true" className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-neutral-200">
                  Novo estabelecimento
                </span>
                <span className="mt-1 block truncate text-[11px] text-neutral-500">
                  Castellino Nails criou uma conta · demonstração
                </span>
              </span>
              <FiCircle
                aria-hidden="true"
                className="size-2.5 shrink-0 fill-[#B6FF00] text-[#B6FF00]"
              />
            </Link>
            <Link
              href="/admin/dashboard/suporte"
              className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/40 p-3 transition hover:border-[#B6FF00]/20 hover:bg-white/[0.025]">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-neutral-300">
                <FiMessageCircle aria-hidden="true" className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-neutral-200">
                  Novo pedido de suporte
                </span>
                <span className="mt-1 block truncate text-[11px] text-neutral-500">
                  Luanda Care Studio precisa de ajuda · demonstração
                </span>
              </span>
              <FiCircle
                aria-hidden="true"
                className="size-2.5 shrink-0 fill-white/30 text-white/30"
              />
            </Link>
          </div>
          <div className="mt-4 rounded-xl border border-[#B6FF00]/15 bg-[#B6FF00]/[0.05] p-3">
            <p className="text-xs font-medium text-[#B6FF00]">
              Notificações push
            </p>
            <p className="mt-1 text-xs leading-5 text-neutral-400">
              Esta área está preparada para avisar quando uma nova conta for
              criada ou chegar um pedido de suporte.
            </p>
          </div>
        </article>
      </section>

      <section className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#111111]">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-5">
          <div>
            <h2 className="text-sm font-semibold text-white sm:text-base">
              Estabelecimentos recentes
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              Uma amostra da atividade na TUKWENDA
            </p>
          </div>
          <span className="text-xs text-neutral-500">
            Atualizado agora · demonstração
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead className="bg-white/[0.035] text-[10px] font-medium uppercase tracking-[0.08em] text-neutral-500">
              <tr>
                <th className="px-4 py-3 sm:px-5">Estabelecimento</th>
                <th className="px-4 py-3">Reservas</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3 sm:px-5">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {establishments.map((establishment) => (
                <tr
                  key={establishment.name}
                  className="text-xs text-neutral-300 transition hover:bg-white/[0.025]">
                  <td className="px-4 py-3.5 sm:px-5">
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-black text-[10px] font-semibold text-neutral-300">
                        {establishment.initials}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-medium text-neutral-100">
                          {establishment.name}
                        </span>
                        <span className="mt-1 block truncate text-[10px] text-neutral-500">
                          {establishment.category}
                        </span>
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 tabular-nums">
                    {establishment.bookings}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium ${establishment.status === "Ativo" ? "bg-[#B6FF00] text-black" : "bg-white/[0.07] text-neutral-300"}`}>
                      <span
                        className={`size-1.5 rounded-full ${establishment.status === "Ativo" ? "bg-black" : "bg-neutral-400"}`}
                      />
                      {establishment.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 sm:px-5">
                    <span className="text-[11px] text-neutral-500">
                      Ver perfil
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SuperAdminShell>
  );
}
