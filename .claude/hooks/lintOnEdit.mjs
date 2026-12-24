// Corre eslint --fix no ficheiro editado, se for .ts/.tsx dentro de apps/web.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
const file = input?.tool_input?.file_path?.replaceAll("\\", "/");

if (!file || !/apps\/web\/.*\.tsx?$/.test(file)) process.exit(0);

try {
  execFileSync("pnpm", ["--filter", "web", "exec", "eslint", "--fix", file], {
    stdio: "pipe",
    shell: true,
  });
} catch (error) {
  // exit 2 devolve os erros de lint ao Claude para ele corrigir
  console.error(`${error.stdout ?? ""}${error.stderr ?? ""}`);
  process.exit(2);
}
