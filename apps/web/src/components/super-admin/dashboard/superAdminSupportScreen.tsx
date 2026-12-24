import {
  FiBookOpen,
  FiChevronDown,
  FiClock,
  FiMessageCircle,
  FiSearch,
  FiShield,
} from "react-icons/fi";
import { SuperAdminShell } from "./superAdminShell";

const tickets = [
  {
    id: "SUP-1042",
    establishment: "Castellino Nails",
    subject: "Atualizar o horário de funcionamento",
    category: "Página de reservas",
    date: "Hoje, 09:18",
    priority: "Normal",
    status: "Aberto",
  },
  {
    id: "SUP-1041",
    establishment: "Luanda Care Studio",
    subject: "Não consigo alterar os serviços",
    category: "Serviços",
    date: "Hoje, 08:42",
    priority: "Alta",
    status: "Em atendimento",
  },
  {
    id: "SUP-1039",
    establishment: "Barbearia Muxima",
    subject: "Dúvida sobre uma reserva",
    category: "Agenda",
    date: "Ontem, 16:05",
    priority: "Normal",
    status: "Aberto",
  },
  {
    id: "SUP-1037",
    establishment: "Studio Kalu",
    subject: "Como partilhar a página de reservas?",
    category: "Conta e perfil",
    date: "Ontem, 14:31",
    priority: "Baixa",
    status: "Resolvido",
  },
];

const topics = [
  {
    title: "Conta e acesso",
    description: "Início de sessão, perfil e segurança",
    count: "12 artigos",
    icon: FiShield,
  },
  {
    title: "Agenda e reservas",
    description: "Horários, bloqueios e marcações",
    count: "08 artigos",
    icon: FiClock,
  },
  {
    title: "Página de reservas",
    description: "Configuração e partilha da página",
    count: "06 artigos",
    icon: FiBookOpen,
  },
];

function TicketStatus({ status }: { status: string }) {
  const resolved = status === "Resolvido";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium ${resolved ? "bg-[#B6FF00] text-black" : status === "Em atendimento" ? "bg-white/[0.09] text-neutral-200" : "bg-white/[0.05] text-neutral-400"}`}>
      <span
        className={`size-1.5 rounded-full ${resolved ? "bg-black" : status === "Em atendimento" ? "bg-[#B6FF00]" : "bg-neutral-500"}`}
      />
      {status}
    </span>
  );
}

export function SuperAdminSupportScreen() {
  return (
    <SuperAdminShell section="support">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-neutral-500">Apoio aos estabelecimentos</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Centro de suporte
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">
            Acompanha dúvidas e ajuda os espaços a tirarem melhor partido da
            TUKWENDA.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-neutral-400">
          <span className="size-1.5 rounded-full bg-[#B6FF00]" />
          Dados de demonstração
        </span>
      </header>

      <section
        aria-label="Resumo do suporte"
        className="grid gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <p className="text-xs text-neutral-500">Conversas abertas</p>
          <p className="mt-3 text-2xl font-semibold">07</p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Aguardam acompanhamento
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <p className="text-xs text-neutral-500">Em atendimento</p>
          <p className="mt-3 text-2xl font-semibold">02</p>
          <p className="mt-1 text-[10px] text-neutral-500">A decorrer agora</p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <p className="text-xs text-neutral-500">Resolvidas esta semana</p>
          <p className="mt-3 text-2xl font-semibold">18</p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Pedidos concluídos
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-[#111111] p-4">
          <p className="text-xs text-neutral-500">Tempo médio de resposta</p>
          <p className="mt-3 text-2xl font-semibold">—</p>
          <p className="mt-1 text-[10px] text-neutral-500">
            Disponível com dados reais
          </p>
        </article>
      </section>

      <section className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.75fr)]">
        <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-4 sm:px-5">
            <div>
              <h2 className="text-sm font-semibold">Pedidos recentes</h2>
              <p className="mt-1 text-xs text-neutral-500">
                Dúvidas enviadas pelos estabelecimentos
              </p>
            </div>
            <div className="flex w-full gap-2 sm:w-auto">
              <label className="relative min-w-0 flex-1 sm:w-56 sm:flex-none">
                <span className="sr-only">Pesquisar pedidos</span>
                <FiSearch
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500"
                />
                <input
                  type="search"
                  placeholder="Pesquisar pedido"
                  className="h-9 w-full rounded-lg border border-white/10 bg-black pl-9 pr-3 text-xs text-white outline-none placeholder:text-neutral-600 focus:border-[#B6FF00]/60"
                />
              </label>
              <button
                type="button"
                className="flex h-9 shrink-0 items-center gap-2 rounded-lg border border-white/10 px-3 text-[11px] text-neutral-300 transition hover:bg-white/[0.04]">
                Estado{" "}
                <FiChevronDown
                  aria-hidden="true"
                  className="size-3.5 text-neutral-500"
                />
              </button>
            </div>
          </div>
          <div className="divide-y divide-white/[0.07]">
            {tickets.map((ticket) => (
              <article
                key={ticket.id}
                className="p-4 transition hover:bg-white/[0.02] sm:px-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-neutral-400">
                      <FiMessageCircle aria-hidden="true" className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-[10px] font-medium text-neutral-500">
                          {ticket.id}
                        </span>
                        <span className="text-[10px] text-neutral-600">·</span>
                        <span className="text-[10px] text-neutral-500">
                          {ticket.category}
                        </span>
                      </div>
                      <h3 className="mt-1 truncate text-xs font-medium text-neutral-100">
                        {ticket.subject}
                      </h3>
                      <p className="mt-1 text-[10px] text-neutral-500">
                        {ticket.establishment} · {ticket.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 pl-12 sm:pl-0">
                    <TicketStatus status={ticket.status} />
                    <span
                      className={`hidden rounded-full border px-2 py-1 text-[9px] sm:inline-flex ${ticket.priority === "Alta" ? "border-[#B6FF00]/25 text-[#B6FF00]" : "border-white/[0.08] text-neutral-500"}`}>
                      {ticket.priority}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <footer className="border-t border-white/10 px-4 py-3 text-[10px] text-neutral-500 sm:px-5">
            A mostrar 4 exemplos · os pedidos reais ainda não estão ligados
          </footer>
        </article>

        <aside className="rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold">Base de conhecimento</h2>
              <p className="mt-1 text-xs text-neutral-500">
                Tópicos de ajuda mais usados
              </p>
            </div>
            <FiBookOpen
              aria-hidden="true"
              className="size-4 text-neutral-500"
            />
          </div>
          <div className="mt-4 space-y-2">
            {topics.map((topic) => {
              const Icon = topic.icon;
              return (
                <div
                  key={topic.title}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/30 p-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.05] text-neutral-400">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-medium text-neutral-200">
                      {topic.title}
                    </span>
                    <span className="mt-1 block truncate text-[10px] text-neutral-500">
                      {topic.description}
                    </span>
                  </span>
                  <span className="shrink-0 text-[9px] text-neutral-600">
                    {topic.count}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-xl border border-[#B6FF00]/15 bg-[#B6FF00]/[0.05] p-3">
            <p className="text-xs font-medium text-[#B6FF00]">Próximo passo</p>
            <p className="mt-1 text-xs leading-5 text-neutral-400">
              Quando o suporte estiver ligado, poderás responder, atribuir e
              acompanhar cada conversa nesta área.
            </p>
          </div>
        </aside>
      </section>
    </SuperAdminShell>
  );
}
