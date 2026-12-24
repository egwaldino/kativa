"use client";

import {
  FiCamera,
  FiChevronDown,
  FiInstagram,
  FiTrash2,
  FiUpload,
} from "react-icons/fi";
import { BookingFlow } from "@/components/client/booking/booking-flow";
import type { BookingPageScreenProps } from "@/types/booking-page";
import { DashboardSidebar } from "../dashboard-sidebar";

function FormLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-medium text-neutral-300 sm:text-sm">
      {children}
    </span>
  );
}

function TextInput({
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`mt-1.5 h-10 w-full min-w-0 rounded-lg border border-white/15 bg-[#090909] px-3 text-base text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-white/40 sm:text-sm ${className}`}
    />
  );
}

function SelectInput({
  defaultValue,
  options,
}: {
  defaultValue: string;
  options: string[];
}) {
  return (
    <div className="relative mt-1.5">
      <select
        defaultValue={defaultValue}
        className="h-10 w-full appearance-none rounded-lg border border-white/15 bg-[#090909] px-3 pr-9 text-base text-neutral-100 outline-none focus:border-white/40 sm:text-sm">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <FiChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
      />
    </div>
  );
}

function PhonePreview() {
  return (
    <section
      aria-label="Pré-visualização da página pública"
      className="relative mx-auto flex h-full min-h-0 w-full max-w-85 flex-col items-center px-1.5 xl:max-w-87.5">
      <p className="mt-5 mb-3 shrink-0 text-center text-xs text-neutral-500">
        Pré-visualização da página pública
      </p>
      <div className="relative flex min-h-0 max-h-full w-auto max-w-full flex-1 aspect-440/956 flex-col rounded-[3rem] border-[3px] border-[#55575c] bg-gradient-to-br from-[#4a4c52] via-[#242529] to-[#666970] p-[5px] shadow-[0_24px_55px_-25px_#000]">
        <span
          aria-hidden="true"
          className="absolute -left-1.25 top-24 h-9 w-1 rounded-l bg-[#73757a] shadow-[inset_-1px_0_1px_#242529]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-1.25 top-36 h-14 w-1 rounded-l bg-[#73757a] shadow-[inset_-1px_0_1px_#242529]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-1.25 top-32 h-16 w-1 rounded-r bg-[#73757a] shadow-[inset_1px_0_1px_#242529]"
        />
        <div className="flex min-h-0 max-h-full w-auto max-w-full flex-1 aspect-440/956 flex-col self-center overflow-hidden rounded-[2.55rem] border border-black bg-black">
          <div className="relative flex h-9 shrink-0 items-center justify-between px-6 text-[10px] font-semibold text-white">
            <span>9:41</span>
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[17px] w-[76px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black ring-1 ring-white/5"
            />
            <span
              aria-hidden="true"
              className="flex items-center gap-1 text-[8px]">
              <span className="inline-flex h-2.5 items-end gap-px">
                <i className="h-1 w-0.5 rounded-sm bg-white" />
                <i className="h-1.5 w-0.5 rounded-sm bg-white" />
                <i className="h-2 w-0.5 rounded-sm bg-white" />
              </span>
              <span className="text-[9px]">◔</span>
              <span className="h-2.5 w-4 rounded-[3px] border border-white/80 p-px">
                <span className="block h-full w-[78%] rounded-[1px] bg-white" />
              </span>
            </span>
          </div>
          <div className="flex h-7 shrink-0 items-center px-3 text-[9px] text-neutral-500">
            <div className="flex h-5 min-w-0 flex-1 items-center gap-1.5 rounded-full bg-neutral-100 px-2">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              <span className="truncate">castellino.tukwenda.ao</span>
            </div>
          </div>
          <div className="booking-preview-scrollbar @container min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain bg-black">
            <BookingFlow tenant="castellino" embedded />
          </div>
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-1/2 z-10 h-1 w-24 -translate-x-1/2 rounded-full bg-white/80"
          />
        </div>
      </div>
    </section>
  );
}
export function BookingPageScreen({
  workDays,
  onWorkDayEnabledChange,
  onWorkDayTimeChange,
}: BookingPageScreenProps) {
  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-black text-white">
      <DashboardSidebar section="pagina-reservas" />
      <main className="flex h-dvh min-h-0 min-w-0 flex-1 flex-col overflow-hidden px-3 py-4 sm:px-6 sm:py-5 lg:px-7 lg:py-7">
        <header className="mb-5 flex shrink-0 items-start justify-between gap-4 sm:mb-6">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Página de reservas
            </h1>
            <p className="mt-1 text-sm text-neutral-400 sm:text-base">
              Cria e atualiza a tua página de reservas.
            </p>
          </div>
          <button
            type="button"
            className="h-9 shrink-0 touch-manipulation cursor-pointer rounded-lg bg-white px-3 text-xs font-semibold text-black transition hover:bg-neutral-200 sm:px-4 sm:text-sm">
            Guardar
          </button>
        </header>

        <div className="grid min-h-0 min-w-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-4 overflow-hidden xl:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] xl:grid-rows-1 xl:gap-10">
          <div className="booking-scrollbar min-h-0 min-w-0 space-y-8 overflow-y-auto overscroll-contain pb-4 pr-1">
            <section
              aria-labelledby="booking-page-details-heading"
              className="space-y-4">
              <h2
                id="booking-page-details-heading"
                className="border-b border-white/15 pb-2 text-sm font-semibold text-neutral-100 sm:text-base">
                Detalhes da página
              </h2>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-full bg-neutral-200 text-neutral-500 sm:size-14">
                  <FiCamera aria-hidden="true" className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-neutral-300 sm:text-sm">
                    Logotipo do negócio
                  </p>
                  <p className="mt-1 text-[11px] leading-4 text-neutral-500 sm:text-xs">
                    200 × 200px. Imagens PNG, JPG, JPEG e SVG são aceites.
                  </p>
                </div>
                <div className="flex w-full gap-2 pl-15 sm:w-auto sm:pl-0">
                  <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-2.5 text-[11px] font-medium text-neutral-200 transition hover:bg-white/10 sm:text-xs">
                    <FiUpload aria-hidden="true" className="size-3.5" />
                    Carregar
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/svg+xml"
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="button"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-[11px] text-neutral-400 transition hover:bg-white/10 hover:text-white sm:text-xs">
                    <FiTrash2 aria-hidden="true" className="size-3.5" />
                    Eliminar logotipo
                  </button>
                </div>
              </div>

              <label className="block">
                <FormLabel>Nome do negócio</FormLabel>
                <TextInput defaultValue="Castellino Nails" />
              </label>

              <label className="block">
                <FormLabel>O URL da sua página de reservas</FormLabel>
                <div className="mt-1.5 flex h-10 min-w-0 overflow-hidden rounded-lg border border-white/15 bg-[#090909] focus-within:border-white/40">
                  <input
                    defaultValue="castellino"
                    className="min-w-0 flex-1 bg-transparent px-3 text-base text-neutral-100 outline-none sm:text-sm"
                  />
                  <span className="flex shrink-0 items-center border-l border-white/10 px-2 text-[10px] text-neutral-500 sm:px-3 sm:text-xs">
                    .tukwenda.com
                  </span>
                </div>
              </label>

              <label className="block">
                <FormLabel>Setor</FormLabel>
                <SelectInput
                  defaultValue="Salão de beleza"
                  options={[
                    "Salão de beleza",
                    "Barbearia",
                    "Estética",
                    "Outro",
                  ]}
                />
              </label>

              <label className="block">
                <FormLabel>Sobre</FormLabel>
                <textarea
                  defaultValue="Beleza, elegância e cuidado em cada detalhe. Especialistas em unhas, estética e bem-estar."
                  rows={3}
                  className="mt-1.5 w-full resize-y rounded-lg border border-white/15 bg-[#090909] px-3 py-2.5 text-base text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-white/40 sm:text-sm"
                />
              </label>
            </section>

            <section
              aria-labelledby="booking-contact-heading"
              className="space-y-4">
              <div>
                <h2
                  id="booking-contact-heading"
                  className="border-b border-white/15 pb-2 text-sm font-semibold text-neutral-100 sm:text-base">
                  Detalhes de contacto
                </h2>
                <p className="mt-2 text-[11px] text-neutral-500 sm:text-xs">
                  Estes dados serão apresentados aos clientes que visitarem a
                  tua página.
                </p>
              </div>
              <label className="block">
                <FormLabel>Telefone / WhatsApp</FormLabel>
                <div className="mt-1.5 flex min-w-0 gap-2">
                  <div className="relative w-24 shrink-0">
                    <select
                      defaultValue="+244"
                      aria-label="Indicativo do país"
                      className="h-10 w-full appearance-none rounded-lg border border-white/15 bg-[#090909] pl-3 pr-7 text-base text-neutral-100 outline-none sm:text-sm">
                      <option>+244</option>
                      <option>+351</option>
                      <option>+1</option>
                    </select>
                    <FiChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400"
                    />
                  </div>
                  <TextInput defaultValue="964 443 222" className="mt-0" />
                </div>
              </label>
              <label className="block">
                <FormLabel>
                  <span className="inline-flex items-center gap-1.5">
                    <FiInstagram aria-hidden="true" className="size-3.5" />{" "}
                    Instagram
                  </span>
                </FormLabel>
                <TextInput placeholder="Link do Instagram" />
              </label>
            </section>

            <section
              aria-labelledby="booking-location-heading"
              className="space-y-4">
              <div>
                <h2
                  id="booking-location-heading"
                  className="border-b border-white/15 pb-2 text-sm font-semibold text-neutral-100 sm:text-base">
                  Localização
                </h2>
                <p className="mt-2 text-[11px] text-neutral-500 sm:text-xs">
                  Fornece um endereço comercial para facilitar a visita ao
                  negócio.
                </p>
              </div>
              <label className="block">
                <FormLabel>Endereço</FormLabel>
                <TextInput placeholder="Nome da empresa, nome da rua, apto, andar" />
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <label className="block min-w-0">
                  <FormLabel>Bairro</FormLabel>
                  <SelectInput
                    defaultValue="Camama"
                    options={["Camama", "Maianga", "Talatona", "Outro"]}
                  />
                </label>
                <label className="block min-w-0">
                  <FormLabel>Província</FormLabel>
                  <SelectInput
                    defaultValue="Luanda"
                    options={["Luanda", "Benguela", "Huíla", "Outra"]}
                  />
                </label>
              </div>
              <label className="block">
                <FormLabel>País</FormLabel>
                <SelectInput
                  defaultValue="Angola"
                  options={["Angola", "Portugal", "Outro"]}
                />
              </label>
            </section>

            <section
              aria-labelledby="booking-hours-heading"
              className="space-y-4">
              <div>
                <h2
                  id="booking-hours-heading"
                  className="border-b border-white/15 pb-2 text-sm font-semibold text-neutral-100 sm:text-base">
                  Horário de trabalho
                </h2>
                <p className="mt-2 text-[11px] text-neutral-500 sm:text-xs">
                  Destaque quando o teu negócio atende e fecha na tua página de
                  reservas.
                </p>
              </div>
              <div className="space-y-1 rounded-xl border border-white/10 bg-[#0b0b0b] p-2 sm:p-3">
                {workDays.map((day) => (
                  <div
                    key={day.name}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(76px,0.7fr)_minmax(76px,0.7fr)] items-center gap-2 border-b border-white/5 py-2 last:border-b-0 sm:gap-3">
                    <label className="flex min-w-0 items-center gap-2 text-xs text-neutral-300 sm:gap-2.5 sm:text-sm">
                      <input
                        type="checkbox"
                        checked={day.enabled}
                        onChange={(event) =>
                          onWorkDayEnabledChange(
                            day.name,
                            event.currentTarget.checked,
                          )
                        }
                        className="peer sr-only"
                      />
                      <span
                        className={`relative h-4 w-7 shrink-0 rounded-full transition ${day.enabled ? "bg-white" : "bg-neutral-700"}`}>
                        <span
                          className={`absolute top-0.5 size-3 rounded-full transition ${day.enabled ? "left-3.5 bg-black" : "left-0.5 bg-neutral-300"}`}
                        />
                      </span>
                      <span className="truncate">{day.name}</span>
                    </label>
                    <input
                      type="time"
                      aria-label={`${day.name}: hora de abertura`}
                      value={day.start}
                      onChange={(event) =>
                        onWorkDayTimeChange(
                          day.name,
                          "start",
                          event.currentTarget.value,
                        )
                      }
                      disabled={!day.enabled}
                      className="h-8 w-full min-w-0 appearance-none rounded-md border border-white/15 bg-[#080808] px-1.5 text-center text-xs text-neutral-200 outline-none focus:border-white/40 disabled:opacity-40 sm:px-2 sm:text-sm"
                    />
                    <input
                      type="time"
                      aria-label={`${day.name}: hora de fecho`}
                      value={day.end}
                      onChange={(event) =>
                        onWorkDayTimeChange(
                          day.name,
                          "end",
                          event.currentTarget.value,
                        )
                      }
                      disabled={!day.enabled}
                      className="h-8 w-full min-w-0 appearance-none rounded-md border border-white/15 bg-[#080808] px-1.5 text-center text-xs text-neutral-200 outline-none focus:border-white/40 disabled:opacity-40 sm:px-2 sm:text-sm"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="min-h-0 min-w-0 overflow-hidden border-t border-white/10 pt-4 xl:pt-0 xl:border-t-0">
            <PhonePreview />
          </div>
        </div>
      </main>
    </div>
  );
}
