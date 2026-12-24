---
name: commitar
description: Verifica o código, escreve a mensagem de commit em português, pede confirmação e faz commit e push. Só usar quando o utilizador escrever /commitar.
disable-model-invocation: true
---

# Commitar

1. Corre `git status` e `git diff` para ver o que mudou. Se não houver alterações, avisa e pára.
2. Corre `pnpm --filter web lint` e `pnpm --filter web exec tsc --noEmit`. Se falharem, mostra os erros e pára. Não faças commit com erros.
3. Se houver alterações em código (`apps/`, `packages/`), chama o subagente `revisor` para rever as alterações.
   Se reportar itens em "Bloqueia commit", mostra-os e pára. Os itens "Deve corrigir" e "Sugestão" mostra-os
   ao utilizador num resumo curto e pergunta se quer corrigir antes de continuar.
   Se só mudaram ficheiros de configuração ou documentação (`.claude/`, `*.md`), salta este passo.
4. Regista só os ficheiros relevantes com `git add <ficheiros>`. Nunca uses `git add -A`. Nunca incluas `.env*`.
   Se `pnpm-lock.yaml` mudou sem relação com a tarefa, pergunta antes de o incluir.
5. Escreve a mensagem em português, no formato `tipo: descrição curta` (feat, fix, refactor, chore, docs).
   Não quero que tenha coautoria que o Claude Code indicar.
6. Mostra a mensagem e os ficheiros ao utilizador e pergunta: "Confirmas esta mensagem?".
   Termina a mensagem com essa pergunta, num parágrafo próprio.
7. Só depois de o utilizador confirmar: `git commit` e logo a seguir `git push` (com `-u origin <branch>` se a branch ainda não tiver upstream).
8. Nunca uses `--force`, `--no-verify` nem `--amend` sem o utilizador pedir.
9. No fim, indica o hash do commit e a branch para onde foi o push.

<!-- TODO: quando a main estiver organizada, recusar push direto na main e criar uma branch feat/... -->
