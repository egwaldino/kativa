---
paths:
  - "apps/web/**"
---

# Regras do front (apps/web)

## Next.js
- Este Next.js (16) tem mudanças incompatíveis. Antes de usar uma API ou convenção
  que não esteja já no código, lê `node_modules/next/dist/docs/`.
- Server Component por defeito. `"use client"` só quando há estado, efeitos,
  eventos do browser ou APIs do browser.
- `page.tsx` fino: `metadata` + um componente. Sem lógica nem dados dentro.

## Componentes
- `Screen` só visual: recebe tudo por props. A lógica fica em hooks.
- Um componente por ficheiro; se passar de ~300 linhas, divide.
- Antes de criar um componente, procura se já existe um equivalente noutra área.
- Tipos de props em `types/`, não inline em ficheiros grandes.

## Estilo
- Tailwind 4, classes diretamente no JSX. Sem CSS novo em `globals.css`
  salvo variáveis ou utilitários globais.
- Cor de marca `#B6FF00` com texto preto; fundo escuro. Não inventar paleta.
- Mobile primeiro; testar em largura estreita antes de `sm`, `lg` e `xl`.
- Ícones só de `react-icons/fi`.

## Acessibilidade
- Ícones decorativos com `aria-hidden="true"`.
- Botões só com ícone levam `aria-label`.
- Modais: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, fechar com Esc
  e clique fora.
- Imagens com `alt` descritivo em português.
- `<nav>` com `aria-label`; item ativo com `aria-current="page"`.

## Dados
- Sem dados fictícios nos componentes: vão para `lib/mock-data/`.
- Quando a API existir, os formulários validam com schemas Zod de `packages/shared`.
- Preços são números inteiros de kwanzas; formatar só na apresentação com `formatKwanzas`
  (`lib/format-money.ts`), que dá "2.500". Datas com `Intl` em `pt-PT`.
- Regras de data e hora de serviços usam o fuso Africa/Luanda (`todayInLuanda`), nunca o do browser.

## Imagens e links
- Navegação interna com `next/link`, nunca `<a>`.
- Imagens remotas novas: perguntar antes de adicionar domínios em `next.config.ts`.

## Texto
- Toda a UI em português (PT-PT). Na landing, tratamento por "tu".
