import Link from "next/link";
import type { ReactNode } from "react";
import {
  FiActivity,
  FiBriefcase,
  FiGrid,
  FiHelpCircle,
  FiLayers,
  FiSettings,
} from "react-icons/fi";

type SuperAdminSection =
  | "overview"
  | "establishments"
  | "plans"
  | "promotions"
  | "settings"
  | "support";

const navigation = [
  {
    label: "Visão geral",
    href: "/admin/dashboard",
    icon: FiGrid,
    section: "overview" as const,
  },
  {
    label: "Estabelecimentos",
    href: "/admin/dashboard/estabelecimentos",
    icon: FiBriefcase,
    section: "establishments" as const,
  },
  {
    label: "Planos e promoções",
    href: "/admin/dashboard/planos",
    icon: FiLayers,
    section: "plans" as const,
  },
  {
    label: "Definições",
    href: "/admin/dashboard/definicoes",
    icon: FiSettings,
    section: "settings" as const,
  },
];

export function SuperAdminShell({
  children,
  section,
}: {
  children: ReactNode;
  section: SuperAdminSection;
}) {
  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-black text-white">
      <aside className="flex h-dvh w-14 shrink-0 flex-col items-center border-r border-white/10 bg-black px-1.5 py-3 md:w-20 md:px-3 md:py-5 xl:w-64 xl:items-stretch xl:px-4 xl:py-6">
        <div className="mb-6 flex w-full items-center justify-center gap-3 xl:justify-start">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#B6FF00] text-xs font-bold tracking-tight text-black">
            K
          </div>
          <div className="hidden min-w-0 xl:block">
            <p className="text-sm font-bold tracking-[0.16em]">TUKWENDA</p>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.15em] text-neutral-500">
              Super Admin
            </p>
          </div>
        </div>

        <p className="mb-2 hidden px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-600 xl:block">
          Plataforma
        </p>
        <nav
          aria-label="Navegação do super administrador"
          className="w-full space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active =
              item.section === section ||
              (item.section === "plans" && section === "promotions");
            const className = `flex h-10 items-center justify-center gap-3 rounded-xl px-0 text-sm font-medium xl:justify-start xl:px-3 ${active ? "bg-[#B6FF00] text-black" : item.href ? "text-neutral-400 transition hover:bg-white/[0.06] hover:text-white" : "cursor-default text-neutral-500"}`;

            return item.href ? (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-label={item.label}
                title={item.label}
                className={className}>
                <Icon aria-hidden="true" className="size-[18px] shrink-0" />
                <span className="hidden xl:inline">{item.label}</span>
              </Link>
            ) : (
              <div
                key={item.label}
                aria-label={item.label}
                title={`${item.label} · brevemente`}
                className={className}>
                <Icon aria-hidden="true" className="size-[18px] shrink-0" />
                <span className="hidden xl:inline">{item.label}</span>
              </div>
            );
          })}
        </nav>

        <div className="mt-auto w-full space-y-1 border-t border-white/10 pt-3">
          <Link
            href="/admin/dashboard/suporte"
            aria-current={section === "support" ? "page" : undefined}
            aria-label="Centro de suporte"
            title="Centro de suporte"
            className={`flex h-10 items-center justify-center gap-3 rounded-xl text-sm transition xl:justify-start xl:px-3 ${section === "support" ? "bg-[#B6FF00] font-medium text-black" : "text-neutral-400 hover:bg-white/[0.06] hover:text-white"}`}>
            <FiHelpCircle aria-hidden="true" className="size-[18px] shrink-0" />
            <span className="hidden xl:inline">Centro de suporte</span>
          </Link>
          <div className="hidden items-center gap-3 rounded-xl bg-[#111111] p-2.5 xl:flex">
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 bg-neutral-800 text-xs font-semibold">
              EA
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-medium text-white">
                Egwaldino
              </span>
              <span className="block truncate text-[10px] text-neutral-500">
                Administrador
              </span>
            </span>
            <FiActivity
              aria-hidden="true"
              className="size-4 text-neutral-500"
            />
          </div>
        </div>
      </aside>
      <main className="booking-scrollbar h-dvh min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-5 sm:px-6 lg:px-9 lg:py-8">
        <div className="mx-auto max-w-[1440px]">{children}</div>
      </main>
    </div>
  );
}
