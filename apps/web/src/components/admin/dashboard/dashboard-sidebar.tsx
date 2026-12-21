"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiBell,
  FiCalendar,
  FiGrid,
  FiHelpCircle,
  FiLayout,
  FiLogOut,
  FiUsers,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { LogoutModal } from "./logout-modal";
import { HelpSupportModal } from "./help-support-modal";
import { NotificationsModal } from "./notifications-modal";

type DashboardSection = "agenda" | "clientes" | "servicos" | "pagina-reservas";
type NavigationItem = {
  label: string;
  href?: string;
  icon: IconType;
  active?: boolean;
};

export function DashboardSidebar({ section }: { section: DashboardSection }) {
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isHelpSupportModalOpen, setIsHelpSupportModalOpen] = useState(false);
  const [isNotificationsModalOpen, setIsNotificationsModalOpen] = useState(false);

  const navigation: NavigationItem[] = [
    { label: "Agenda", href: "/dashboard", icon: FiCalendar, active: section === "agenda" },
    { label: "Clientes", href: "/dashboard/clientes", icon: FiUsers, active: section === "clientes" },
    { label: "Serviços", href: "/dashboard/servicos", icon: FiGrid, active: section === "servicos" },
    { label: "Página de reservas", href: "/dashboard/pagina-de-reservas", icon: FiLayout, active: section === "pagina-reservas" },
  ];

  return (
    <>
      <aside className="sticky top-0 flex h-dvh w-14 shrink-0 flex-col items-center border-r border-white/10 bg-black px-1.5 py-4 md:w-20 md:px-3 md:py-6 xl:w-[clamp(216px,14vw,280px)] xl:items-stretch xl:px-4 xl:py-6">
        <div className="mb-6 flex w-full items-center justify-center gap-3 md:mb-8 xl:mb-10 xl:justify-start">
          <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-[10px] font-bold text-black md:size-12 md:text-xs">
            CN
          </div>
          <div className="hidden min-w-0 xl:block">
            <p className="truncate text-sm font-semibold text-white">Castellino Nails</p>
            <p className="text-xs text-neutral-400">Luanda, Angola</p>
          </div>
        </div>
        <nav aria-label="Navegação do estabelecimento" className="w-full space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const className = `flex h-10 items-center justify-center gap-3 rounded-xl px-0 text-sm font-medium xl:justify-start xl:px-4 ${item.active ? "bg-white text-black" : "text-neutral-300"}`;
            const content = (
              <>
                <Icon aria-hidden="true" className="size-5 shrink-0" />
                <span className="hidden xl:inline">{item.label}</span>
              </>
            );

            return item.href ? (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                aria-label={item.label}
                title={item.label}
                className={`${className} transition hover:bg-white/10 hover:text-white ${item.active ? "hover:!bg-white hover:!text-black" : ""}`}
              >
                {content}
              </Link>
            ) : (
              <div
                key={item.label}
                aria-label={item.label}
                title={item.label}
                className={className}
              >
                {content}
              </div>
            );
          })}
        </nav>
        <div className="mt-auto w-full space-y-2 pt-4 sm:space-y-3 sm:pt-5">
          <button
            type="button"
            onClick={() => setIsNotificationsModalOpen(true)}
            aria-label="Notificações"
            title="Notificações"
            className="flex min-h-11 w-full touch-manipulation cursor-pointer items-center justify-center gap-3 rounded-lg px-0 text-sm text-neutral-300 transition hover:bg-white/10 hover:text-white sm:min-h-12 xl:justify-start xl:px-3"
          >
            <FiBell aria-hidden="true" className="size-6 shrink-0" />
            <span className="hidden xl:inline">Notificações</span>
          </button>
          <button
            type="button"
            onClick={() => setIsHelpSupportModalOpen(true)}
            aria-label="Ajuda e suporte"
            title="Ajuda e suporte"
            className="flex min-h-11 w-full touch-manipulation cursor-pointer items-center justify-center gap-3 rounded-lg px-0 text-sm text-neutral-300 transition hover:bg-white/10 hover:text-white sm:min-h-12 xl:justify-start xl:px-3"
          >
            <FiHelpCircle aria-hidden="true" className="size-6 shrink-0" />
            <span className="hidden xl:inline">Ajuda e suporte</span>
          </button>
          <button
            type="button"
            onClick={() => setIsLogoutModalOpen(true)}
            aria-label="Sair da conta"
            title="Sair da conta"
            className="flex min-h-11 w-full touch-manipulation cursor-pointer items-center justify-center gap-3 rounded-lg px-0 text-sm text-neutral-300 transition hover:bg-white/10 hover:text-white sm:min-h-12 xl:justify-start xl:px-3"
          >
            <FiLogOut aria-hidden="true" className="size-6 shrink-0" />
            <span className="hidden xl:inline">Sair da conta</span>
          </button>
          <div className="hidden border-t border-white/10 px-3 pt-5 text-lg font-bold tracking-[0.18em] text-white xl:block">
            KATIVA
          </div>
        </div>
      </aside>
      <LogoutModal
        open={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={() => setIsLogoutModalOpen(false)}
      />
      <HelpSupportModal
        open={isHelpSupportModalOpen}
        onClose={() => setIsHelpSupportModalOpen(false)}
      />
      <NotificationsModal
        open={isNotificationsModalOpen}
        onClose={() => setIsNotificationsModalOpen(false)}
      />
    </>
  );
}
