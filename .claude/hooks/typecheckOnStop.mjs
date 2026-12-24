// Quando o Claude termina, corre tsc se houver alterações em apps/web.
// Se houver erros, bloqueia o fim (exit 2) e devolve-os ao Claude para corrigir.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));

// Evita ciclo infinito: se já estamos a continuar por causa deste hook, deixa terminar.
if (input.stop_hook_active) process.exit(0);

const changes = execFileSync("git", ["status", "--porcelain", "--", "apps/web"], {
  encoding: "utf8",
});
if (!changes.trim()) process.exit(0);

try {
  execFileSync("pnpm", ["--filter", "web", "exec", "tsc", "--noEmit"], {
    stdio: "pipe",
    shell: true,
  });
} catch (error) {
  console.error(`Erros de TypeScript. Corrige antes de concluir:\n${error.stdout ?? ""}${error.stderr ?? ""}`);
  process.exit(2);
}
