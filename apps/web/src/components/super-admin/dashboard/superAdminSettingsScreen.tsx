import { FiCheck, FiGlobe, FiGrid, FiLock, FiSettings } from "react-icons/fi";
import { SuperAdminShell } from "./superAdminShell";

const categories = [
  { name: "Salão de beleza", count: "48 estabelecimentos", enabled: true },
  { name: "Barbearia", count: "31 estabelecimentos", enabled: true },
  { name: "Estética e bem-estar", count: "27 estabelecimentos", enabled: true },
  { name: "Outros", count: "22 estabelecimentos", enabled: true },
];

export function SuperAdminSettingsScreen() {
  return (
    <SuperAdminShell section="settings">
      <header className="mb-7">
        <p className="text-sm text-neutral-500">Controlo da plataforma</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
          Definições
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">
          Organiza as categorias e as regras gerais que orientam a experiência
          TUKWENDA.
        </p>
      </header>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
        <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111]">
          <header className="flex items-center gap-3 border-b border-white/10 p-4 sm:p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-neutral-300">
              <FiGrid aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="text-sm font-semibold">
                Categorias de estabelecimentos
              </h2>
              <p className="mt-1 text-xs text-neutral-500">
                As opções apresentadas durante a configuração do perfil.
              </p>
            </div>
          </header>
          <div className="divide-y divide-white/[0.07]">
            {categories.map((category) => (
              <div
                key={category.name}
                className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 text-neutral-500">
                  <FiGrid aria-hidden="true" className="size-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium text-neutral-200">
                    {category.name}
                  </span>
                  <span className="mt-1 block text-[10px] text-neutral-500">
                    {category.count}
                  </span>
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium ${category.enabled ? "bg-[#B6FF00] text-black" : "bg-white/[0.07] text-neutral-400"}`}>
                  <FiCheck aria-hidden="true" className="size-3" />
                  Disponível
                </span>
              </div>
            ))}
          </div>
          <footer className="border-t border-white/10 px-4 py-3 text-[10px] text-neutral-500 sm:px-5">
            Categorias demonstrativas · gestão de categorias ainda não ligada
          </footer>
        </article>

        <div className="space-y-4">
          <article className="rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-white/[0.06] text-neutral-300">
                <FiGlobe aria-hidden="true" className="size-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold">
                  Identidade da plataforma
                </h2>
                <p className="mt-1 text-xs text-neutral-500">
                  Informação pública da TUKWENDA
                </p>
              </div>
            </div>
            <dl className="mt-4 divide-y divide-white/[0.07] text-xs">
              <div className="flex justify-between gap-3 py-3">
                <dt className="text-neutral-500">Nome</dt>
                <dd className="text-neutral-200">TUKWENDA</dd>
              </div>
              <div className="flex justify-between gap-3 py-3">
                <dt className="text-neutral-500">Região inicial</dt>
                <dd className="text-neutral-200">Angola</dd>
              </div>
              <div className="flex justify-between gap-3 py-3">
                <dt className="text-neutral-500">Idioma principal</dt>
                <dd className="text-neutral-200">Português</dd>
              </div>
            </dl>
          </article>
          <article className="rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-white/[0.06] text-neutral-300">
                <FiLock aria-hidden="true" className="size-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold">
                  Acesso de administrador
                </h2>
                <p className="mt-1 text-xs text-neutral-500">
                  Segurança e controlo da conta
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-5 text-neutral-400">
              As permissões e a gestão de administradores serão configuradas
              nesta área quando o controlo de acessos estiver implementado.
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-black/30 px-3 py-2.5 text-[10px] text-neutral-500">
              <FiSettings aria-hidden="true" className="size-3.5" />
              Configuração demonstrativa
            </div>
          </article>
        </div>
      </section>
    </SuperAdminShell>
  );
}
