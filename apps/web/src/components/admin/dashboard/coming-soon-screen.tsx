import type { IconType } from "react-icons";
import { DashboardSidebar } from "./dashboard-sidebar";

export function ComingSoonScreen({
  section,
  icon: Icon,
  eyebrow,
  title,
  description,
  detail,
}: {
  section: "promocoes" | "profissionais";
  icon: IconType;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
}) {
  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-[#09090b] text-white">
      <DashboardSidebar section={section} />
      <main className="relative flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden px-5 py-8 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(91,78,255,0.2),transparent_43%)]"
        />
        <div className="relative mx-auto flex w-full max-w-xl flex-col items-center text-center">
          <p className="mb-12 text-lg font-bold tracking-[0.3em] sm:text-xl">
            TUKWENDA
          </p>
          <div className="grid size-24 place-items-center rounded-[30px] border border-white/10 bg-white/[0.04] shadow-[0_0_70px_rgba(91,78,255,0.16)]">
            <Icon
              aria-hidden="true"
              className="size-10 text-[#9b91ff]"
              strokeWidth={1.5}
            />
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#9b91ff]">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-neutral-400 sm:text-base">
            {description}
          </p>
          <p className="mt-3 text-sm text-neutral-500">{detail}</p>
          <div className="mt-9 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-neutral-400">
            <span className="size-1.5 rounded-full bg-[#8b7cff]" />
            Disponível brevemente
          </div>
        </div>
      </main>
    </div>
  );
}
