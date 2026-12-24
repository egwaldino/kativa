---
name: nova-tela
description: Cria uma tela nova no padrão do TUKWENDA (page fina, Screen, e Container/hook/types/mock quando há estado). Usar quando o utilizador escrever /nova-tela <área> <nome>.
disable-model-invocation: true
argument-hint: <super-admin|admin|cliente> <nome-da-tela>
---

# Nova tela

Argumentos: área (super-admin, admin ou cliente) e nome da tela.
Se faltar algum, pergunta. Antes de escrever código, mostra o plano
(ficheiros e rota) e espera confirmação.

## 1. Escolher o tipo

- **Tela de leitura** (sem estado: listas, cartões, informação): só `Screen`.
  Os dados vêm de `lib/mock-data/` importados diretamente no `Screen`.
- **Tela com estado** (formulários, modais, filtros, seleção): `Container` + hook.

## 2. Ficheiros (por esta ordem)

Em `apps/web/src/`:

1. `types/<nome>.ts`: tipos de dados e `<Nome>ScreenProps` (kebab-case).
2. `lib/mock-data/<nome>.ts`: dados fictícios. NUNCA dentro dos componentes.
3. `hooks/use-<nome>.ts`: só se houver estado. `"use client"`, devolve dados e handlers.
4. `components/<área>/dashboard/<nome>-page/<nome>Screen.tsx`: só visual, recebe tudo por props
   (ou, em tela de leitura, importa o mock).
5. `components/<área>/dashboard/<nome>-page/<nome>Container.tsx`: só se houver hook.
   Chama o hook e passa as props ao Screen. `"use client"`.
6. `app/<grupo>/.../<rota>/page.tsx`: fina. Só `metadata` e o componente. Sem lógica.
   Título: área admin "<Nome> - Tukwenda"; área super-admin "<Nome> | TUKWENDA".
   Descrição em português.

Referência de estrutura: `components/admin/dashboard/services-page/` + `use-services.ts`.

## 3. Moldura e visual

- Área **super-admin**: envolver em `<SuperAdminShell section="...">`
  (acrescentar a secção ao tipo e à navegação do shell se for nova).
- Área **admin**: usar `<DashboardSidebar />` como em `servicesScreen`.
- Área **cliente**: seguir `bookingFlow` e `clientHome`.

Padrão visual (referência: `superAdminPlansScreen.tsx`):
- Cabeçalho: `<header className="mb-7 ...">` com legenda `text-sm text-neutral-500`,
  título `text-2xl font-semibold tracking-tight sm:text-3xl` e descrição
  `text-sm leading-6 text-neutral-400`.
- Fundo escuro, destaque `#B6FF00` com texto preto, cartões com `border-white/10`.
  Reutiliza as classes existentes. Não inventes paleta.
- Ícones só de `react-icons/fi`, sempre com `aria-hidden="true"`.
- Elementos interativos com `aria-label`; modais com `role="dialog"` e `aria-modal`.
- Responsivo: mobile primeiro, navegação compacta abaixo de `xl`.
- Todo o texto da UI em português.

## 4. Regras

- Componentes em camelCase; hooks, types e mocks em kebab-case; pastas em kebab-case.
- Não instalar dependências. Não copiar código longo de outra tela: extrai ou reutiliza.
- Se a tela precisar de um componente que já existe noutra área, reutiliza-o.

## 5. Verificar

Corre `pnpm --filter web lint` e `pnpm --filter web exec tsc --noEmit`.
No fim, lista os ficheiros criados e a rota para abrir no browser.
Não faças commit; isso é com /commitar.
