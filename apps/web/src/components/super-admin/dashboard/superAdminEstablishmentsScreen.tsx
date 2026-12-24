import Link from "next/link";
import {
  FiBriefcase,
  FiChevronDown,
  FiMapPin,
  FiSearch,
  FiTrendingUp,
} from "react-icons/fi";
import { SuperAdminShell } from "./superAdminShell";

const accounts = [
  {
    slug: "castellino",
    initials: "CN",
    name: "Castellino Nails",
    category: "Salão de beleza",
    location: "Luanda, Angola",
    bookings: "248",
    joined: "19 dez 2026",
    status: "Ativo",
  },
  {
    slug: "luanda-care-studio",
    initials: "LC",
    name: "Luanda Care Studio",
    category: "Estética",
    location: "Luanda, Angola",
    bookings: "186",
    joined: "17 dez 2026",
    status: "Ativo",
  },
  {
    slug: "barbearia-muxima",
    initials: "BM",
    name: "Barbearia Muxima",
    category: "Barbearia",
    location: "Talatona, Angola",
    bookings: "104",
    joined: "15 dez 2026",
    status: "Em pausa",
  },
  {
    slug: "studio-kalu",
    initials: "SK",
    name: "Studio Kalu",
    category: "Salão de beleza",
    location: "Benguela, Angola",
    bookings: "92",
    joined: "12 dez 2026",
    status: "Ativo",
  },
  {
    slug: "atelier-maria",
    initials: "AM",
    name: "Atelier Maria",
    category: "Unhas e estética",
    location: "Luanda, Angola",
    bookings: "63",
    joined: "10 dez 2026",
    status: "Ativo",
  },
  {
    slug: "vida-bela",
    initials: "VB",
    name: "Vida Bela",
    category: "Bem-estar",
    location: "Huambo, Angola",
    bookings: "41",
    joined: "08 dez 2026",
    status: "Desativado",
  },
];

function StatusPill({ status }: { status: string }) {
  const active = status === "Ativo";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium ${active ? "bg-[#B6FF00] text-black" : "bg-white/[0.07] text-neutral-300"}`}>
      <span
        className={`size-1.5 rounded-full ${active ? "bg-black" : "bg-neutral-500"}`}
      />
      {status}
    </span>
  );
}

export function SuperAdminEstablishmentsScreen() {
  return (
    <SuperAdminShell section="establishments">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-neutral-500">Contas da plataforma</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Estabelecimentos
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">
            Acompanha os espaços que usam a TUKWENDA e a atividade das suas
            páginas de reservas.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-neutral-400">
          <span className="size-1.5 rounded-full bg-[#B6FF00]" />
          Dados de demonstração
        </span>
      </header>

      <section
        aria-label="Resumo dos estabelecimentos"
        className="grid gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-neutral-500">Contas registadas</p>
            <FiBriefcase
              aria-hidden="true"
              className="size-4 text-neutral-500"
            />
          </div>
          <p className="mt-3 text-2xl font-semibold">128</p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Em toda a plataforma
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-neutral-500">Ativos</p>
            <span className="size-2 rounded-full bg-[#B6FF00]" />
          </div>
          <p className="mt-3 text-2xl font-semibold">116</p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Com página publicada
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-neutral-500">Em pausa</p>
            <span className="size-2 rounded-full bg-neutral-500" />
          </div>
          <p className="mt-3 text-2xl font-semibold">08</p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Páginas temporariamente inativas
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-neutral-500">Novos este mês</p>
            <FiTrendingUp
              aria-hidden="true"
              className="size-4 text-[#B6FF00]"
            />
          </div>
          <p className="mt-3 text-2xl font-semibold">12</p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Criaram conta na TUKWENDA
          </p>
        </article>
      </section>

      <section className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#111111]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-4 sm:px-5">
          <div>
            <h2 className="text-sm font-semibold">Todas as contas</h2>
            <p className="mt-1 text-xs text-neutral-500">
              Pesquisa e estado dos estabelecimentos
            </p>
          </div>
          <div className="flex w-full flex-wrap gap-2 sm:w-auto">
            <label className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
              <span className="sr-only">Pesquisar estabelecimento</span>
              <FiSearch
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500"
              />
              <input
                type="search"
                placeholder="Nome ou localização"
                className="h-10 w-full rounded-lg border border-white/10 bg-black pl-9 pr-3 text-sm text-white outline-none placeholder:text-neutral-600 focus:border-[#B6FF00]/60"
              />
            </label>
            <button
              type="button"
              className="flex h-10 shrink-0 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs text-neutral-300 transition hover:bg-white/[0.04]">
              Todos os estados{" "}
              <FiChevronDown
                aria-hidden="true"
                className="size-3.5 text-neutral-500"
              />
            </button>
          </div>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-[minmax(230px,1.3fr)_minmax(150px,1fr)_70px_100px_100px_90px] bg-white/[0.035] text-[10px] font-medium uppercase tracking-[0.08em] text-neutral-500">
              <span className="px-5 py-3">Estabelecimento</span>
              <span className="px-4 py-3">Localização</span>
              <span className="px-4 py-3">Reservas</span>
              <span className="px-4 py-3">Criado</span>
              <span className="px-4 py-3">Estado</span>
              <span className="px-5 py-3">Plano</span>
            </div>
            <div className="divide-y divide-white/[0.07]">
              {accounts.map((account, index) => (
                <Link
                  key={account.name}
                  href={`/admin/dashboard/estabelecimentos/${account.slug}`}
                  aria-label={`Abrir detalhes de ${account.name}`}
                  className="grid grid-cols-[minmax(230px,1.3fr)_minmax(150px,1fr)_70px_100px_100px_90px] items-center text-xs text-neutral-300 transition hover:bg-white/[0.035] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B6FF00]">
                  <span className="flex min-w-0 items-center gap-3 px-5 py-3.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-black text-[10px] font-semibold text-neutral-300">
                      {account.initials}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-neutral-100">
                        {account.name}
                      </span>
                      <span className="mt-1 block truncate text-[10px] text-neutral-500">
                        {account.category}
                      </span>
                    </span>
                  </span>
                  <span className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin
                        aria-hidden="true"
                        className="size-3.5 text-neutral-600"
                      />
                      {account.location}
                    </span>
                  </span>
                  <span className="px-4 py-3.5 tabular-nums">
                    {account.bookings}
                  </span>
                  <span className="px-4 py-3.5 text-neutral-500">
                    {account.joined}
                  </span>
                  <span className="px-4 py-3.5">
                    <StatusPill status={account.status} />
                  </span>
                  <span className="px-5 py-3.5 text-neutral-500">
                    {index < 3
                      ? ["Gestão", "Presença", "Presença"][index]
                      : "Presença"}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="divide-y divide-white/[0.07] md:hidden">
          {accounts.map((account, index) => (
            <Link
              key={account.name}
              href={`/admin/dashboard/estabelecimentos/${account.slug}`}
              aria-label={`Abrir detalhes de ${account.name}`}
              className="block p-4 transition hover:bg-white/[0.035] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B6FF00]">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-black text-[10px] font-semibold text-neutral-300">
                  {account.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="truncate text-xs font-medium text-neutral-100">
                      {account.name}
                    </h3>
                    <StatusPill status={account.status} />
                  </div>
                  <p className="mt-1 text-[10px] text-neutral-500">
                    {account.category}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-neutral-500">
                    <span className="inline-flex items-center gap-1">
                      <FiMapPin aria-hidden="true" className="size-3" />
                      {account.location}
                    </span>
                    <span>{account.bookings} reservas</span>
                    <span>{account.joined}</span>
                  </div>
                  <p className="mt-2 text-[10px] text-neutral-500">
                    Plano{" "}
                    <span className="text-neutral-300">
                      {index < 3
                        ? ["Gestão", "Presença", "Presença"][index]
                        : "Presença"}
                    </span>
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-[10px] text-neutral-500 sm:px-5">
          <span>A mostrar 6 de 128 contas</span>
          <span>Lista demonstrativa · sem dados ligados ao backend</span>
        </footer>
      </section>
    </SuperAdminShell>
  );
}
