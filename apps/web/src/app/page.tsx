import Link from "next/link";
import {
  FiArrowDownRight,
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
  FiCalendar,
  FiCheck,
  FiChevronDown,
  FiClock,
  FiGrid,
  FiHeart,
  FiLink,
  FiMapPin,
  FiScissors,
  FiUsers,
} from "react-icons/fi";

const features = [
  {
    number: "01",
    title: "A tua página, com a tua cara.",
    description:
      "Apresenta o estabelecimento, os serviços, os horários e os contactos num único link.",
    icon: FiLink,
  },
  {
    number: "02",
    title: "A agenda sempre à mão.",
    description:
      "Vê as marcações, organiza o teu dia e bloqueia os períodos em que não estás disponível.",
    icon: FiCalendar,
  },
  {
    number: "03",
    title: "Mais contexto sobre os clientes.",
    description:
      "Consulta os contactos e o histórico de reservas para atender cada pessoa com mais cuidado.",
    icon: FiUsers,
  },
];

function BrandMark() {
  return (
    <Link
      href="/"
      aria-label="TUKWENDA — página inicial"
      className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-xl bg-[#B6FF00] text-xs font-bold tracking-wide text-black">
        T
      </span>
      <span className="text-sm font-bold tracking-[0.2em] text-white">
        TUKWENDA
      </span>
    </Link>
  );
}

function AgendaPreview() {
  return (
    <div className="relative mx-auto w-full max-w-125">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[34px] bg-[#B6FF00]/[0.07] blur-3xl"
      />
      <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#101010] shadow-2xl shadow-black/60">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[#B6FF00] text-black">
              <FiGrid aria-hidden="true" className="size-4" />
            </span>
            <span>
              <span className="block text-xs font-semibold">Agenda</span>
              <span className="mt-0.5 block text-[10px] text-neutral-500">
                Castellino Nails · Luanda
              </span>
            </span>
          </div>
          <span className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] text-neutral-400">
            Esta semana
          </span>
        </div>
        <div className="p-4 sm:p-5">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.13em] text-neutral-500">
                Sábado
              </p>
              <p className="mt-1 text-2xl font-semibold">
                19{" "}
                <span className="text-xs font-normal text-neutral-500">
                  dezembro
                </span>
              </p>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-[#B6FF00]">
              <span className="size-1.5 rounded-full bg-[#B6FF00]" />
              Agenda atualizada
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center text-[9px] text-neutral-600">
            {["S", "T", "Q", "Q", "S", "S", "D"].map((day, i) => (
              <span key={`${day}-${i}`}>{day}</span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-1.5 text-center text-[10px]">
            {["15", "16", "17", "18", "19", "20", "21"].map((day) => (
              <span
                key={day}
                className={`grid aspect-square place-items-center rounded-lg ${day === "19" ? "bg-[#B6FF00] font-semibold text-black" : "text-neutral-400"}`}>
                {day}
              </span>
            ))}
          </div>
          <div className="my-4 h-px bg-white/[0.07]" />
          <div className="space-y-2.5">
            {[
              {
                time: "09:00",
                service: "Manicure gel",
                client: "Ana Miguel",
                active: true,
              },
              {
                time: "11:30",
                service: "Unhas de Natal",
                client: "Sara Lima",
                active: false,
              },
              {
                time: "14:00",
                service: "Gelinho",
                client: "Juliana Martins",
                active: false,
              },
            ].map((booking) => (
              <div
                key={booking.time}
                className="flex items-center gap-3 rounded-xl border border-white/6 bg-black/40 p-3">
                <span
                  className={`h-9 w-0.5 shrink-0 rounded-full ${booking.active ? "bg-[#B6FF00]" : "bg-white/15"}`}
                />
                <span className="w-10 shrink-0 text-[10px] font-medium text-neutral-400">
                  {booking.time}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-medium text-white">
                    {booking.service}
                  </span>
                  <span className="mt-1 block truncate text-[9px] text-neutral-500">
                    {booking.client}
                  </span>
                </span>
                {booking.active && (
                  <FiCheck
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#B6FF00]"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-white/4 px-3 py-2.5">
            <span className="inline-flex items-center gap-2 text-[10px] text-neutral-400">
              <FiClock aria-hidden="true" className="size-3.5" />O teu dia,
              organizado num só lugar
            </span>
            <FiArrowUpRight
              aria-hidden="true"
              className="size-3.5 text-neutral-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="booking-scrollbar h-dvh overflow-y-auto overflow-x-hidden bg-black text-white">
      <header className="sticky top-0 z-30 border-b border-white/6 bg-black/80 backdrop-blur-xl">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <BrandMark />
          <div className="hidden items-center gap-7 md:flex">
            <a
              href="#vantagens"
              className="text-xs text-neutral-400 transition hover:text-white">
              O que podes fazer
            </a>
            <a
              href="#como-funciona"
              className="text-xs text-neutral-400 transition hover:text-white">
              Como funciona
            </a>
            <a
              href="#planos"
              className="text-xs text-neutral-400 transition hover:text-white">
              Planos
            </a>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="hidden px-2 py-2 text-xs font-medium text-neutral-300 transition hover:text-white sm:inline-flex">
              Entrar
            </Link>
            <Link
              href="/cadastro"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#B6FF00] px-3 text-xs font-semibold text-black transition hover:bg-[#a8ed00] sm:px-4">
              Criar conta{" "}
              <FiArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:pt-24">
        <div
          aria-hidden="true"
          className="absolute left-1/2 -top-72.5 size-140 -translate-x-1/2 rounded-full bg-[#B6FF00]/8 blur-[120px]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-3 py-1.5 text-[10px] font-medium text-neutral-300 sm:text-xs">
              <span className="size-1.5 rounded-full bg-[#B6FF00]" />A
              plataforma feita para negócios locais
            </p>
            <h1 className="mt-6 text-[clamp(2.7rem,8vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.06em]">
              A tua agenda.
              <br />O teu negócio.
              <br />
              <span className="text-[#B6FF00]">Mais simples.</span>
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-6 text-neutral-400 sm:text-base sm:leading-7">
              Apresenta os teus serviços, recebe marcações online e mantém tudo
              organizado — sem complicar a forma como trabalhas.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/cadastro"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#B6FF00] px-5 text-sm font-semibold text-black transition hover:bg-[#a8ed00]">
                Criar conta gratuita{" "}
                <FiArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a
                href="#como-funciona"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/10 px-5 text-sm font-medium text-neutral-300 transition hover:bg-white/4 hover:text-white">
                Descobrir a TUKWENDA{" "}
                <FiArrowDownRight aria-hidden="true" className="size-4" />
              </a>
            </div>
            <p className="mt-4 text-[10px] text-neutral-600">
              Sem pagamentos online de serviços. Os teus clientes pagam no
              estabelecimento.
            </p>
          </div>
          <AgendaPreview />
        </div>
      </section>

      <section
        aria-label="Resumo da demonstração"
        className="border-y border-white/[0.07] bg-[#0a0a0a] px-5 py-7 sm:px-8 sm:py-9">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {[
            { value: "01", label: "link para partilhar" },
            { value: "24/7", label: "acesso à tua página" },
            { value: "100%", label: "pagamento no local" },
            { value: "0", label: "pagamentos online" },
          ].map((item) => (
            <div
              key={item.label}
              className="border-l border-[#B6FF00]/35 pl-3 sm:pl-4">
              <p className="text-xl font-semibold tracking-tight text-[#B6FF00] sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-[10px] leading-4 text-neutral-500 sm:text-xs">
                {item.label}
              </p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-5 max-w-7xl text-[9px] text-neutral-700">
          Pré-visualização da proposta TUKWENDA · funcionalidades e
          disponibilidade podem evoluir.
        </p>
      </section>

      <section
        id="vantagens"
        className="border-y border-white/6 bg-[#080808] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B6FF00]">
              Uma rotina com menos fricção
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Tudo o que precisas para receber uma marcação.
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3 md:gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className="group rounded-2xl border border-white/8 bg-[#101010] p-5 transition hover:border-[#B6FF00]/30 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium tracking-[0.15em] text-neutral-600">
                      {feature.number}
                    </span>
                    <span className="grid size-10 place-items-center rounded-xl bg-white/5 text-neutral-300 transition group-hover:bg-[#B6FF00] group-hover:text-black">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-neutral-500 sm:text-sm">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B6FF00]">
              Começar é simples
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Do primeiro passo à primeira marcação.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-neutral-400">
              A TUKWENDA ajuda-te a organizar a presença digital do teu
              estabelecimento ao teu ritmo.
            </p>
            <Link
              href="/cadastro"
              className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 px-4 text-xs font-semibold text-white transition hover:border-[#B6FF00]/40 hover:text-[#B6FF00]">
              Começar agora{" "}
              <FiArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {[
              {
                number: "01",
                title: "Cria a conta do estabelecimento",
                body: "Diz-nos o nome, a categoria e como podemos entrar em contacto.",
              },
              {
                number: "02",
                title: "Prepara a tua página",
                body: "Adiciona os serviços, os horários e as informações que os clientes precisam.",
              },
              {
                number: "03",
                title: "Partilha o teu link",
                body: "Os clientes consultam a página e escolhem quando querem marcar.",
              },
            ].map((step) => (
              <article
                key={step.number}
                className="flex gap-4 rounded-2xl border border-white/8 bg-[#101010] p-4 sm:gap-5 sm:p-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#B6FF00] text-[10px] font-bold text-black">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-neutral-500">
                    {step.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/6 bg-[#080808] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B6FF00]">
              Uma presença mais completa
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Da descoberta à marcação, sem perder o fio.
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-500">
              Mostra o que fazes e deixa o cliente escolher o próximo passo.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <article className="rounded-2xl border border-white/8 bg-[#111111] p-5 sm:p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-[#B6FF00] text-black">
                <FiScissors aria-hidden="true" className="size-4" />
              </span>
              <h3 className="mt-5 text-base font-semibold">
                Serviços bem apresentados
              </h3>
              <p className="mt-2 text-xs leading-5 text-neutral-500">
                Organiza os teus serviços com nome, duração, descrição e preço
                pago no estabelecimento.
              </p>
              <div className="mt-5 rounded-xl border border-white/[0.07] bg-black/50 p-3">
                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="font-medium text-neutral-200">
                    Manicure gel
                  </span>
                  <span className="text-neutral-500">30 min</span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-white/[0.07]">
                  <div className="h-full w-2/3 rounded-full bg-[#B6FF00]" />
                </div>
              </div>
            </article>
            <article className="rounded-2xl border border-white/8 bg-[#111111] p-5 sm:p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-white/6 text-neutral-200">
                <FiUsers aria-hidden="true" className="size-4" />
              </span>
              <h3 className="mt-5 text-base font-semibold">
                Clientes num só lugar
              </h3>
              <p className="mt-2 text-xs leading-5 text-neutral-500">
                Consulta os contactos e o histórico de marcações para acompanhar
                a relação com cada cliente.
              </p>
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/[0.07] bg-black/50 p-3">
                <span className="grid size-7 place-items-center rounded-full bg-neutral-800 text-[9px] font-semibold">
                  AM
                </span>
                <span className="text-[10px] font-medium text-neutral-300">
                  Ana Miguel
                </span>
                <span className="ml-auto text-[9px] text-neutral-600">
                  cliente
                </span>
              </div>
            </article>
            <article className="rounded-2xl border border-white/8 bg-[#111111] p-5 sm:p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-white/6 text-neutral-200">
                <FiClock aria-hidden="true" className="size-4" />
              </span>
              <h3 className="mt-5 text-base font-semibold">
                Horários à tua maneira
              </h3>
              <p className="mt-2 text-xs leading-5 text-neutral-500">
                Define os dias de funcionamento e indica os períodos em que não
                podes receber marcações.
              </p>
              <div className="mt-5 flex items-center justify-between rounded-xl border border-white/[0.07] bg-black/50 p-3 text-[10px]">
                <span className="text-neutral-400">Segunda a sexta</span>
                <span className="font-medium text-neutral-200">
                  09:00 — 18:00
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="planos" className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B6FF00]">
                Planos TUKWENDA
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Um plano para cada fase.
              </h2>
            </div>
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-neutral-500">
              Preços em definição
            </span>
          </div>
          <div className="grid gap-3 md:grid-cols-3 md:gap-4">
            {[
              {
                name: "Presença",
                subtitle: "Para começar",
                features: [
                  "Página pública",
                  "Catálogo de serviços",
                  "Agenda de reservas",
                ],
              },
              {
                name: "Gestão",
                subtitle: "Para organizar o dia a dia",
                features: [
                  "Tudo de Presença",
                  "Gestão de clientes",
                  "Modelos de promoção",
                ],
              },
              {
                name: "Escala",
                subtitle: "Para crescer com estrutura",
                features: [
                  "Tudo de Gestão",
                  "Vários estabelecimentos",
                  "Mais ferramentas de gestão",
                ],
              },
            ].map((plan, index) => (
              <article
                key={plan.name}
                className={`flex min-h-64 flex-col rounded-2xl border p-5 sm:p-6 ${index === 1 ? "border-[#B6FF00]/45 bg-[#11130a]" : "border-white/10 bg-[#101010]"}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  {index === 1 && (
                    <span className="rounded-full bg-[#B6FF00] px-2.5 py-1 text-[9px] font-semibold uppercase text-black">
                      Mais ferramentas
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-neutral-500">{plan.subtitle}</p>
                <p className="mt-5 text-sm font-medium text-neutral-300">
                  Preço por definir
                </p>
                <ul className="mt-4 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-xs text-neutral-400">
                      <FiCheck
                        aria-hidden="true"
                        className="size-3.5 text-[#B6FF00]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/cadastro"
                  className={`mt-auto inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 pt-4 text-xs font-semibold transition ${index === 1 ? "text-black" : "text-neutral-300"} ${index === 1 ? "bg-[#B6FF00] hover:bg-[#a8ed00]" : "border border-white/10 hover:bg-white/4"}`}>
                  Começar{" "}
                  <FiArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-4 text-[10px] leading-5 text-neutral-600">
            Os planos são uma proposta demonstrativa. Preços, limites e
            subscrições ainda não estão definidos. Os serviços continuam a ser
            pagos diretamente no estabelecimento.
          </p>
        </div>
      </section>

      <section className="border-y border-white/6 bg-[#080808] px-5 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B6FF00]">
              Feita para negócios locais
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Se recebes marcações, há espaço para ti.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {[
              { name: "Beleza", icon: FiHeart },
              { name: "Barbearia", icon: FiScissors },
              { name: "Bem-estar", icon: FiMapPin },
              { name: "Outros serviços", icon: FiGrid },
            ].map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.name}
                  className="flex min-h-28 flex-col justify-between rounded-2xl border border-white/8 bg-[#101010] p-4 sm:min-h-36 sm:p-5">
                  <Icon aria-hidden="true" className="size-5 text-[#B6FF00]" />
                  <span className="text-xs font-medium text-neutral-300">
                    {category.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B6FF00]">
                Uma ideia da experiência
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Feita para quem marca e para quem atende.
              </h2>
            </div>
            <span className="text-[9px] text-neutral-600">
              Exemplos ilustrativos · não são avaliações reais
            </span>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              {
                quote:
                  "Encontro os serviços e os horários sem precisar de várias mensagens.",
                role: "Cliente · exemplo",
              },
              {
                quote:
                  "Consigo perceber rapidamente o que está disponível e como chegar.",
                role: "Cliente · exemplo",
              },
              {
                quote:
                  "A página deixa a informação do meu espaço toda organizada.",
                role: "Estabelecimento · exemplo",
              },
            ].map((item, index) => (
              <article
                key={item.role + index}
                className="rounded-2xl border border-white/8 bg-[#101010] p-5 sm:p-6">
                <span className="text-3xl font-semibold leading-none text-[#B6FF00]">
                  “
                </span>
                <p className="mt-3 min-h-16 text-sm leading-6 text-neutral-300">
                  {item.quote}
                </p>
                <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-4">
                  <span className="grid size-7 place-items-center rounded-full bg-white/[0.07] text-[9px] font-semibold text-neutral-300">
                    0{index + 1}
                  </span>
                  <span className="text-[10px] text-neutral-500">
                    {item.role}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B6FF00]">
              Perguntas frequentes
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Antes de começares.
            </h2>
          </div>
          <div className="space-y-2">
            {[
              {
                question: "Os clientes pagam online?",
                answer:
                  "Não. Nesta fase, os clientes marcam através da página e pagam o serviço diretamente no estabelecimento.",
              },
              {
                question: "Como começo a usar a TUKWENDA?",
                answer:
                  "Cria a conta do estabelecimento, indica a categoria e os contactos e depois prepara os dados da tua página de reservas.",
              },
              {
                question: "Posso gerir os meus horários?",
                answer:
                  "A proposta TUKWENDA inclui uma agenda para definires os horários e organizares as marcações do estabelecimento.",
              },
              {
                question: "A TUKWENDA serve apenas para salões?",
                answer:
                  "Não. A estrutura pode servir diferentes negócios locais que trabalham com serviços e marcações.",
              },
            ].map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-white/8 bg-[#101010] px-4 py-4 open:border-[#B6FF00]/25 sm:px-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xs font-medium text-neutral-200 [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <FiChevronDown
                    aria-hidden="true"
                    className="size-4 shrink-0 text-neutral-500 transition group-open:rotate-180 group-open:text-[#B6FF00]"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-xs leading-5 text-neutral-500">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/6 bg-[#080808] px-5 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B6FF00]">
                Ideias para o teu negócio
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Guias e novidades TUKWENDA.
              </h2>
            </div>
            <span className="text-[10px] text-neutral-600">
              Conteúdo editorial em preparação
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                title: "Como preparar os serviços da tua página",
                category: "Página de reservas",
              },
              {
                title: "Pequenos hábitos para uma agenda mais organizada",
                category: "Gestão do dia a dia",
              },
              {
                title: "Como apresentar uma promoção aos teus clientes",
                category: "Crescimento",
              },
            ].map((article, index) => (
              <article
                key={article.title}
                className="group overflow-hidden rounded-2xl border border-white/8 bg-[#101010]">
                <div
                  className={`flex h-28 items-end p-4 ${index === 0 ? "bg-linear-to-br from-[#B6FF00]/20 via-[#161616] to-black" : index === 1 ? "bg-linear-to-br from-white/8 via-[#161616] to-black" : "bg-linear-to-br from-[#B6FF00]/10 via-[#202020] to-black"}`}>
                  <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-black/50 text-[#B6FF00]">
                    <FiBookOpen aria-hidden="true" className="size-4" />
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-neutral-600">
                    {article.category}
                  </p>
                  <h3 className="mt-2 text-sm font-medium leading-5 text-neutral-200 group-hover:text-white">
                    {article.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1 text-[10px] text-neutral-500">
                    Em breve{" "}
                    <FiArrowRight aria-hidden="true" className="size-3" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 overflow-hidden rounded-[28px] border border-[#B6FF00]/20 bg-[#B6FF00] p-6 text-black sm:p-9 lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/55">
              A próxima marcação pode começar aqui
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
              Dá ao teu negócio um lugar na TUKWENDA.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-black/65">
              Cria a tua conta e começa a preparar a página de reservas do teu
              estabelecimento.
            </p>
          </div>
          <Link
            href="/cadastro"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-black px-5 text-sm font-semibold text-[#B6FF00] transition hover:bg-neutral-900">
            Criar conta <FiArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/[0.07] px-5 py-6 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <BrandMark />
          <p className="text-[10px] text-neutral-600">
            © 2026 TUKWENDA · Feito para negócios locais em Angola
          </p>
          <Link
            href="/login"
            className="text-xs text-neutral-400 transition hover:text-white">
            Entrar na tua conta{" "}
            <FiArrowUpRight
              aria-hidden="true"
              className="ml-1 inline size-3.5"
            />
          </Link>
        </div>
      </footer>
    </main>
  );
}
