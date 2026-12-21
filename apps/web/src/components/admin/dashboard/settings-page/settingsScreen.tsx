"use client";

import { useState } from "react";
import {
  FiAlertTriangle,
  FiBell,
  FiCamera,
  FiCalendar,
  FiCheck,
  FiClock,
  FiSettings,
  FiUpload,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { DashboardSidebar } from "../dashboard-sidebar";

function SettingsCard({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: IconType;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#111111] p-4 sm:p-5">
      <div className="mb-5 flex items-start gap-3 border-b border-white/10 pb-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-neutral-300">
          <Icon aria-hidden="true" className="size-4" />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-white sm:text-base">{title}</h2>
          {description && <p className="mt-1 text-xs leading-5 text-neutral-400 sm:text-sm">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function SettingsInput({ label, defaultValue, placeholder }: { label: string; defaultValue?: string; placeholder?: string }) {
  return (
    <label className="block min-w-0 space-y-1.5 text-xs font-medium text-neutral-300 sm:text-sm">
      {label}
      <input
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="h-11 w-full min-w-0 rounded-lg border border-white/15 bg-[#090909] px-3 text-base font-normal text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-white/40 sm:text-sm"
      />
    </label>
  );
}

function SettingsSelect({ label, defaultValue, options }: { label: string; defaultValue: string; options: string[] }) {
  return (
    <label className="block min-w-0 space-y-1.5 text-xs font-medium text-neutral-300 sm:text-sm">
      {label}
      <select
        defaultValue={defaultValue}
        className="h-11 w-full min-w-0 appearance-none rounded-lg border border-white/15 bg-[#090909] px-3 text-base font-normal text-neutral-100 outline-none focus:border-white/40 sm:text-sm"
      >
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function NotificationOption({ title, description, defaultChecked = true }: { title: string; description: string; defaultChecked?: boolean }) {
  return (
    <label className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-2">
      <span className="min-w-0">
        <span className="block text-sm font-medium text-neutral-100">{title}</span>
        <span className="mt-0.5 block text-xs leading-5 text-neutral-400">{description}</span>
      </span>
      <input type="checkbox" defaultChecked={defaultChecked} className="size-5 shrink-0 accent-white" />
    </label>
  );
}

export function SettingsScreen() {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");

  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-black text-white">
      <DashboardSidebar section="definicoes" />
      <main className="booking-scrollbar h-dvh min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-clip px-3 py-4 sm:px-6 sm:py-5 lg:px-7 lg:py-7">
        <header className="mb-6 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Definições</h1>
            <p className="mt-1 text-sm text-neutral-400 sm:text-base">Gere as informações e preferências do teu estabelecimento.</p>
          </div>
          <button type="button" className="h-10 shrink-0 rounded-lg bg-white px-3 text-xs font-semibold text-black transition hover:bg-neutral-200 sm:px-4 sm:text-sm">
            Guardar alterações
          </button>
        </header>

        <div className="grid min-w-0 gap-4 xl:grid-cols-2 xl:gap-5">
          <SettingsCard
            icon={FiSettings}
            title="Perfil do estabelecimento"
            description="Informações apresentadas aos teus clientes na página de reservas."
          >
            <div className="mb-4 grid min-w-0 grid-cols-[48px_minmax(0,1fr)] items-center gap-3 rounded-xl border border-white/10 bg-[#090909] p-3 md:flex md:flex-wrap">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-neutral-400">
                <FiCamera aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-neutral-200">Logótipo do estabelecimento</p>
                <p className="mt-0.5 text-xs leading-5 text-neutral-500">PNG, JPG ou SVG · recomendado 200 × 200 px</p>
              </div>
              <label className="col-span-2 inline-flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 px-3 text-xs font-medium text-neutral-200 transition hover:bg-white/10 md:ml-auto md:w-auto">
                <FiUpload aria-hidden="true" className="size-3.5" />
                Carregar logótipo
                <input type="file" accept="image/png,image/jpeg,image/svg+xml" className="sr-only" />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <SettingsInput label="Nome do estabelecimento" defaultValue="Castellino Nails" />
              <SettingsSelect label="Setor" defaultValue="Salão de beleza" options={["Salão de beleza", "Barbearia", "Estética", "Outro"]} />
              <SettingsInput label="WhatsApp" defaultValue="+244 964 443 222" />
              <SettingsInput label="Morada" defaultValue="Rua 25, Patriota, Luanda" />
            </div>
          </SettingsCard>

          <SettingsCard
            icon={FiCalendar}
            title="Preferências de reservas"
            description="Define as condições que acompanham as marcações dos clientes."
          >
            <div className="space-y-4">
              <SettingsSelect label="Antecedência para cancelamento" defaultValue="Até 24 horas antes" options={["Até 24 horas antes", "Até 12 horas antes", "Sem limite de antecedência"]} />
              <div className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#090909] px-3">
                <span className="text-sm text-neutral-300">Pagamento</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-neutral-100"><FiCheck aria-hidden="true" className="size-4 text-emerald-400" /> Pago no estabelecimento</span>
              </div>
              <p className="text-xs leading-5 text-neutral-500">Os clientes pagam diretamente no estabelecimento após o serviço.</p>
            </div>
          </SettingsCard>

          <SettingsCard
            icon={FiBell}
            title="Notificações"
            description="Escolhe os avisos que queres receber sobre a atividade do estabelecimento."
          >
            <div className="divide-y divide-white/10">
              <NotificationOption title="Novas reservas" description="Recebe um aviso quando um cliente marca um serviço." />
              <NotificationOption title="Cancelamentos" description="Sabe quando uma reserva é cancelada ou alterada." />
              <NotificationOption title="Resumo diário" description="Recebe um resumo das reservas previstas para o dia." defaultChecked={false} />
            </div>
          </SettingsCard>

          <SettingsCard
            icon={FiClock}
            title="Preferências regionais"
            description="Formatos usados nos horários, valores e comunicações."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <SettingsSelect label="Idioma" defaultValue="Português (Angola)" options={["Português (Angola)", "Português (Portugal)", "English"]} />
              <SettingsSelect label="Fuso horário" defaultValue="Luanda (GMT+1)" options={["Luanda (GMT+1)", "Lisboa (GMT+0)", "UTC"]} />
              <div className="sm:col-span-2">
                <SettingsSelect label="Moeda" defaultValue="Kwanza angolano (AOA)" options={["Kwanza angolano (AOA)", "Euro (EUR)", "Dólar americano (USD)"]} />
              </div>
            </div>
          </SettingsCard>
        </div>

        <section className="mt-5 rounded-2xl border border-red-400/20 bg-red-500/[0.035] p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-red-500/10 text-red-300">
                <FiAlertTriangle aria-hidden="true" className="size-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-white sm:text-base">Zona de perigo</h2>
                <p className="mt-1 max-w-xl text-xs leading-5 text-neutral-400 sm:text-sm">
                  Eliminar a conta remove o acesso ao estabelecimento e aos dados associados. Esta ação não pode ser desfeita.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsDeleteDialogOpen(true)}
              className="h-10 shrink-0 rounded-lg border border-red-400/40 px-4 text-sm font-medium text-red-300 transition hover:bg-red-500/10 motion-reduce:transition-none"
            >
              Eliminar conta
            </button>
          </div>
        </section>
      </main>
      {isDeleteDialogOpen && (
        <div
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsDeleteDialogOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-account-title"
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#171717] p-5 text-white shadow-2xl sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-red-500/10 text-red-300">
                <FiAlertTriangle aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 id="delete-account-title" className="text-lg font-semibold">Eliminar conta?</h2>
                <p className="mt-2 text-sm leading-6 text-neutral-400">
                  A eliminação da conta e dos dados do estabelecimento é permanente. Confirma a tua identidade com a password de administrador.
                </p>
              </div>
            </div>
            <label className="mt-5 block space-y-1.5 text-sm font-medium text-neutral-300">
              Password de administrador
              <input
                type="password"
                value={deletePassword}
                onChange={(event) => setDeletePassword(event.target.value)}
                autoComplete="current-password"
                placeholder="Introduz a tua password"
                className="h-11 w-full rounded-lg border border-white/15 bg-[#090909] px-3 text-base font-normal text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-white/40 sm:text-sm"
              />
            </label>
            <p id="delete-account-server-note" className="mt-2 text-xs leading-5 text-neutral-500">
              A password será validada no servidor quando a eliminação de conta estiver ligada.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => {
                  setIsDeleteDialogOpen(false);
                  setDeletePassword("");
                }}
                className="h-11 rounded-lg px-4 text-sm font-medium text-neutral-300 transition hover:bg-white/10 motion-reduce:transition-none"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled
                aria-describedby="delete-account-server-note"
                className="h-11 cursor-not-allowed rounded-lg bg-red-500/20 px-4 text-sm font-semibold text-red-200/50"
              >
                Confirmar eliminação
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
