"use client";

import { createPortal } from "react-dom";
import { FiClock, FiEdit2, FiPlus, FiX } from "react-icons/fi";
import { DashboardSidebar } from "../dashboardSidebar";
import { formatKwanzas } from "@/lib/format-money";
import type { Service, ServicesScreenProps } from "@/types/service";

function ServiceEditorModal({
  service,
  onClose,
  onSave,
}: {
  service: Service | null;
  onClose: () => void;
  onSave: () => void;
}) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/70 p-3 backdrop-blur-sm sm:p-5"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-editor-title"
        className="my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/10 bg-[#171717] p-4 text-white shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-neutral-400">Catálogo de serviços</p>
            <h2 id="service-editor-title" className="mt-1 text-xl font-semibold">
              {service ? "Editar serviço" : "Novo serviço"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário"
            className="grid size-10 shrink-0 touch-manipulation cursor-pointer place-items-center rounded-lg text-neutral-400 transition hover:bg-white/10 hover:text-white"
          >
            <FiX aria-hidden="true" className="size-5" />
          </button>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSave();
          }}
          className="space-y-4"
        >
          <label className="block space-y-2 text-sm font-medium text-neutral-200">
            Nome do serviço
            <input
              required
              defaultValue={service?.name ?? ""}
              placeholder="Ex.: Unhas de gel"
              className="h-11 w-full rounded-lg border border-white/10 bg-black px-3 text-base font-normal text-white outline-none placeholder:text-neutral-500 focus:border-white/40 sm:text-sm"
            />
          </label>
          <label className="block space-y-2 text-sm font-medium text-neutral-200">
            Descrição
            <textarea
              defaultValue={service?.description ?? ""}
              placeholder="Descreve brevemente o serviço"
              rows={3}
              className="w-full resize-y rounded-lg border border-white/10 bg-black px-3 py-2.5 text-base font-normal text-white outline-none placeholder:text-neutral-500 focus:border-white/40 sm:text-sm"
            />
          </label>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <label className="block min-w-0 space-y-2 text-sm font-medium text-neutral-200">
              Duração (min)
              <input
                type="number"
                min={5}
                step={5}
                defaultValue={service?.duration ?? 30}
                className="h-11 w-full min-w-0 rounded-lg border border-white/10 bg-black px-3 text-base font-normal text-white outline-none focus:border-white/40 sm:text-sm"
              />
            </label>
            <label className="block min-w-0 space-y-2 text-sm font-medium text-neutral-200">
              Preço (AOA)
              <input
                inputMode="numeric"
                defaultValue={service ? formatKwanzas(service.price) : ""}
                placeholder="2.500"
                className="h-11 w-full min-w-0 rounded-lg border border-white/10 bg-black px-3 text-base font-normal text-white outline-none placeholder:text-neutral-500 focus:border-white/40 sm:text-sm"
              />
            </label>
          </div>
          <label className="flex min-h-11 items-center gap-3 rounded-lg border border-white/10 px-3 text-sm text-neutral-200">
            <input type="checkbox" defaultChecked className="size-4 accent-white" />
            Serviço ativo e disponível para marcação
          </label>
          <div className="flex flex-col-reverse gap-2 border-t border-white/10 pt-4 sm:flex-row sm:justify-end sm:gap-3 sm:pt-5">
            <button
              type="button"
              onClick={onClose}
              className="h-11 touch-manipulation cursor-pointer rounded-lg px-4 text-sm font-medium text-neutral-300 transition hover:bg-white/10 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="h-11 touch-manipulation cursor-pointer rounded-lg bg-white px-4 text-sm font-semibold text-black transition hover:bg-neutral-200"
            >
              Guardar serviço
            </button>
          </div>
        </form>
      </section>
    </div>,
    document.body,
  );
}

export function ServicesScreen({
  services,
  isEditorOpen,
  selectedService,
  onCreateService,
  onEditService,
  onCloseEditor,
  onSaveService,
}: ServicesScreenProps) {
  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-black text-white">
      <DashboardSidebar section="servicos" />
      <main className="h-dvh min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-clip px-3 py-4 sm:px-6 sm:py-5 lg:px-7 lg:py-7">
        <header className="mb-5 flex items-start justify-between gap-3 sm:mb-6 sm:gap-5">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Serviços</h1>
            <p className="mt-1 max-w-2xl text-sm text-neutral-400 sm:text-base">
              Gere o catálogo, os preços e a duração das marcações.
            </p>
          </div>
          <button
            type="button"
            onClick={onCreateService}
            className="inline-flex h-10 shrink-0 touch-manipulation cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 text-xs font-semibold text-black transition hover:bg-neutral-200 sm:gap-2 sm:px-4 sm:text-sm"
          >
            <FiPlus aria-hidden="true" className="size-4" />
            <span className="hidden min-[390px]:inline">Novo serviço</span>
            <span className="min-[390px]:hidden">Novo</span>
          </button>
        </header>

        <section aria-label="Catálogo de serviços">
          <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
            <h2 className="text-base font-semibold text-neutral-100 sm:text-lg">Catálogo de serviços</h2>
            <div className="flex shrink-0 items-center gap-3 rounded-lg bg-[#1d1d1d] px-3 py-2 text-xs text-neutral-300 sm:gap-5 sm:px-4 sm:text-sm">
              <span>Serviços publicados</span>
              <span className="font-medium text-white">{String(services.length).padStart(2, "0")}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.name}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#111111]"
              >
                <div
                  role="img"
                  aria-label={service.imageDescription}
                  className="aspect-[1.8] w-full bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(180deg,rgba(0,0,0,.03),rgba(0,0,0,.08)),url("${service.image}")`,
                  }}
                />
                <div className="p-3 sm:p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-neutral-100 sm:text-base">{service.name}</h3>
                      <p className="mt-1.5 min-h-9 text-xs leading-5 text-neutral-400">
                        {service.description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-1 text-[10px] font-medium text-emerald-300 sm:text-xs">
                      Ativo
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-neutral-300 sm:text-sm">
                    <span className="inline-flex items-center gap-1.5 text-neutral-400">
                      <FiClock aria-hidden="true" className="size-3.5" />
                      {service.duration} min
                    </span>
                    <span className="font-semibold text-neutral-100">AOA {formatKwanzas(service.price)}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEditService(service)}
                    className="mt-3 inline-flex h-9 w-full touch-manipulation cursor-pointer items-center justify-center gap-2 rounded-lg bg-white text-xs font-semibold text-black transition hover:bg-neutral-200 sm:h-10 sm:text-sm"
                  >
                    <FiEdit2 aria-hidden="true" className="size-3.5" />
                    Editar serviço
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      {isEditorOpen && (
        <ServiceEditorModal
          service={selectedService}
          onClose={onCloseEditor}
          onSave={onSaveService}
        />
      )}
    </div>
  );
}
