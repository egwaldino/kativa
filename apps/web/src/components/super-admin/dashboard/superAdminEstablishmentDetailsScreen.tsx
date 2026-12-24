import Link from "next/link";
import type { ReactNode } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCalendar,
  FiCreditCard,
  FiExternalLink,
  FiPhone,
  FiShield,
} from "react-icons/fi";
import { SuperAdminShell } from "./superAdminShell";

const demoAccounts = {
  castellino: {
    initials: "CN",
    name: "Castellino Nails",
    category: "Salão de beleza",
    location: "Luanda, Angola",
    created: "19 dez 2026",
    bookings: "248",
    plan: "Gestão",
    status: "Ativo",
  },
  "luanda-care-studio": {
    initials: "LC",
    name: "Luanda Care Studio",
    category: "Estética",
    location: "Luanda, Angola",
    created: "17 dez 2026",
    bookings: "186",
    plan: "Presença",
    status: "Ativo",
  },
  "barbearia-muxima": {
    initials: "BM",
    name: "Barbearia Muxima",
    category: "Barbearia",
    location: "Talatona, Angola",
    created: "15 dez 2026",
    bookings: "104",
    plan: "Presença",
    status: "Em pausa",
  },
  "studio-kalu": {
    initials: "SK",
    name: "Studio Kalu",
    category: "Salão de beleza",
    location: "Benguela, Angola",
    created: "12 dez 2026",
    bookings: "92",
    plan: "Presença",
    status: "Ativo",
  },
  "atelier-maria": {
    initials: "AM",
    name: "Atelier Maria",
    category: "Unhas e estética",
    location: "Luanda, Angola",
    created: "10 dez 2026",
    bookings: "63",
    plan: "Presença",
    status: "Ativo",
  },
  "vida-bela": {
    initials: "VB",
    name: "Vida Bela",
    category: "Bem-estar",
    location: "Huambo, Angola",
    created: "08 dez 2026",
    bookings: "41",
    plan: "Presença",
    status: "Desativado",
  },
} as const;

type Establishment = (typeof demoAccounts)[keyof typeof demoAccounts];

function DetailCard({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof FiBriefcase;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5">
      <header className="mb-4 flex items-center gap-3 border-b border-white/[0.07] pb-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-neutral-300">
          <Icon aria-hidden="true" className="size-4" />
        </span>
        <h2 className="text-sm font-semibold">{title}</h2>
      </header>
      {children}
    </section>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-2 py-2.5 text-xs">
      <dt className="text-neutral-500">{label}</dt>
      <dd className="text-right text-neutral-200">{value}</dd>
    </div>
  );
}

export function SuperAdminEstablishmentDetailsScreen({
  slug,
}: {
  slug: string;
}) {
  const account: Establishment =
    demoAccounts[slug as keyof typeof demoAccounts] ?? demoAccounts.castellino;
  const active = account.status === "Ativo";

  return (
    <SuperAdminShell section="establishments">
      <Link
        href="/admin/dashboard/estabelecimentos"
        className="mb-5 inline-flex items-center gap-2 text-xs text-neutral-400 transition hover:text-white">
        <FiArrowLeft aria-hidden="true" className="size-4" />
        Voltar aos estabelecimentos
      </Link>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-[#111111] text-xs font-semibold text-neutral-200 sm:size-14">
            {account.initials}
          </span>
          <div className="min-w-0">
            <p className="text-xs text-neutral-500">
              Detalhes do estabelecimento
            </p>
            <h1 className="mt-1 truncate text-xl font-semibold tracking-tight sm:text-2xl">
              {account.name}
            </h1>
            <p className="mt-1 text-xs text-neutral-500">
              {account.category} · {account.location}
            </p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${active ? "bg-[#B6FF00] text-black" : "bg-white/[0.08] text-neutral-300"}`}>
          <span
            className={`size-1.5 rounded-full ${active ? "bg-black" : "bg-neutral-500"}`}
          />
          {account.status}
        </span>
      </header>

      <section
        aria-label="Resumo da conta"
        className="mb-4 grid gap-3 min-[480px]:grid-cols-3">
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <p className="text-xs text-neutral-500">Plano atual</p>
          <p className="mt-2 text-lg font-semibold">{account.plan}</p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Plano demonstrativo
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <p className="text-xs text-neutral-500">Reservas registadas</p>
          <p className="mt-2 text-lg font-semibold">{account.bookings}</p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Atividade de demonstração
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <p className="text-xs text-neutral-500">Conta criada</p>
          <p className="mt-2 text-lg font-semibold">{account.created}</p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Data demonstrativa
          </p>
        </article>
      </section>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
        <div className="space-y-4">
          <DetailCard title="Perfil e contacto" icon={FiBriefcase}>
            <dl className="divide-y divide-white/[0.06]">
              <DetailRow label="Categoria" value={account.category} />
              <DetailRow label="Localização" value={account.location} />
              <DetailRow label="Morada" value="Gerida pelo estabelecimento" />
              <DetailRow label="WhatsApp" value="Gerido pelo estabelecimento" />
              <DetailRow
                label="Página pública"
                value={`tukwenda.app/${slug}`}
              />
            </dl>
            <p className="mt-3 text-[10px] leading-5 text-neutral-500">
              Os dados de perfil são mantidos pelo próprio estabelecimento.
            </p>
          </DetailCard>

          <DetailCard title="Atividade na TUKWENDA" icon={FiCalendar}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.07] bg-black/30 p-3">
                <p className="text-[10px] text-neutral-500">
                  Reservas apresentadas
                </p>
                <p className="mt-1 text-sm font-semibold">{account.bookings}</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-black/30 p-3">
                <p className="text-[10px] text-neutral-500">
                  Página de reservas
                </p>
                <p className="mt-1 text-sm font-medium text-[#B6FF00]">
                  {active ? "Disponível" : "Indisponível"}
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-white/[0.07] bg-black/30 p-3">
              <FiPhone
                aria-hidden="true"
                className="mt-0.5 size-3.5 shrink-0 text-neutral-500"
              />
              <p className="text-[10px] leading-5 text-neutral-400">
                Os clientes marcam na TUKWENDA e pagam os serviços diretamente
                no estabelecimento. Não são processados pagamentos online de
                serviços.
              </p>
            </div>
          </DetailCard>
        </div>

        <div className="space-y-4">
          <DetailCard title="Plano e pagamento à TUKWENDA" icon={FiCreditCard}>
            <div className="rounded-xl border border-[#B6FF00]/20 bg-[#B6FF00]/[0.05] p-3">
              <p className="text-[10px] font-medium uppercase tracking-wide text-[#B6FF00]">
                Plano atribuído
              </p>
              <p className="mt-1 text-base font-semibold text-white">
                {account.plan}
              </p>
              <p className="mt-1 text-[10px] text-neutral-500">
                Definições comerciais demonstrativas
              </p>
            </div>
            <dl className="mt-3 divide-y divide-white/[0.06]">
              <DetailRow
                label="Estado da cobrança"
                value="Ainda não configurada"
              />
              <DetailRow label="Método de pagamento" value="Por definir" />
              <DetailRow label="Próxima cobrança" value="Por definir" />
            </dl>
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-white/[0.07] bg-black/30 p-3">
              <FiShield
                aria-hidden="true"
                className="mt-0.5 size-3.5 shrink-0 text-neutral-500"
              />
              <p className="text-[10px] leading-5 text-neutral-400">
                Esta área destina-se à eventual subscrição do estabelecimento na
                TUKWENDA. Não representa pagamentos dos clientes pelos serviços.
              </p>
            </div>
          </DetailCard>

          <DetailCard title="Histórico de cobranças" icon={FiCreditCard}>
            <div className="py-3 text-center">
              <span className="mx-auto grid size-10 place-items-center rounded-xl bg-white/[0.04] text-neutral-500">
                <FiCreditCard aria-hidden="true" className="size-4" />
              </span>
              <p className="mt-3 text-xs font-medium text-neutral-300">
                Sem registos de cobrança
              </p>
              <p className="mt-1 text-[10px] text-neutral-500">
                O histórico aparecerá aqui quando a faturação da plataforma
                estiver definida.
              </p>
            </div>
          </DetailCard>
        </div>
      </div>
      <p className="mt-4 text-[10px] text-neutral-600">
        <FiExternalLink aria-hidden="true" className="mr-1 inline size-3" />
        Detalhes e valores apresentados são demonstrativos.
      </p>
    </SuperAdminShell>
  );
}
