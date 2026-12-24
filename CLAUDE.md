# TUKWENDA

SaaS multi-tenant para qualquer tipo de estabelecimento que trabalha com agendamentos, marcações ou reservas. Começa em Angola, Luanda.
UI em português (PT-PT), tratamento por "tu" na landing. Moeda: Kwanza (AOA).

## Estrutura (monorepo pnpm)
- apps/web: Next.js 16 + React 19 + Tailwind 4 + zod (implementado, só com mocks enquanto a API ou backend ainda não está criado)
- apps/api: Express 5 + Prisma 7 + Postgres + Zod (ainda sem código)
- packages/shared: schemas Zod e tipos partilhados web/api

## Comandos
- pnpm install (só pnpm; nunca npm/yarn)
- pnpm --filter web dev | build | lint
- pnpm --filter web exec tsc --noEmit

## Áreas do web (route groups)
(public)/[tenant] cliente final · (auth) login/cadastro ·
(admin)/dashboard estabelecimento · (super-admin)/admin/dashboard dono da plataforma (Tukwenda)

## Convenções
- Página fina em app/**/page.tsx; UI em components/<área>/..., lógica separada em hooks/, tipos em types/
- Componentes (.tsx em components/) em camelCase (ex.: dashboardSidebar.tsx); hooks, types, services e mocks em kebab-case (ex.: use-agenda.ts); pastas em kebab-case
- Dados fictícios só em lib/mock-data; nunca espalhados nos componentes
- Cor de marca #B6FF00 sobre fundo escuro; usar as classes existentes, não inventar paleta
- Textos de UI, código e commits em português

## Regras
- Este Next.js tem mudanças incompatíveis: ler node_modules/next/dist/docs/ antes de mexer em convenções
- Funcionalidade nova: propor plano antes de escrever código
- Não instalar dependências sem perguntar
- Antes de concluir: lint + tsc sem erros
- Nunca ler nem commitar .env
