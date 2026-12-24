# TUKWENDA

SaaS multi-tenant de agendamentos, marcações e reservas para estabelecimentos. Começa em Angola (Luanda).

## Estrutura

| Pasta | Descrição |
|---|---|
| `apps/web` | Frontend Next.js 16, React 19 e Tailwind 4 (por agora só com dados fictícios) |
| `apps/api` | Backend Express 5, Prisma 7 e Postgres (por criar) |
| `packages/shared` | Schemas Zod e tipos partilhados (por criar) |

## Comandos

```bash
pnpm install
pnpm --filter web dev
pnpm --filter web build
pnpm --filter web lint
pnpm --filter web exec tsc --noEmit
```

Requer Node `^20.19`, `^22.12` ou `^24` e pnpm 11.

## Áreas da aplicação

- `/`: landing page
- `/login` e `/cadastro`: autenticação
- `/dashboard`: painel do estabelecimento
- `/admin/dashboard`: painel da plataforma (Tukwenda)
- `/[tenant]`: página pública de reservas de cada estabelecimento

Convenções e regras de trabalho estão em [CLAUDE.md](CLAUDE.md).
