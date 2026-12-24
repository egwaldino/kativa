"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import { PromotionFormFields } from "./promotionFormFields";
import { PromotionPreview } from "./promotionPreview";
import type { PromotionFormModalProps } from "@/types/promotion";

export function PromotionFormModal({
  editor,
  services,
  onCloseEditor,
  onChangeField,
  onSubmit,
}: PromotionFormModalProps) {
  // Só fecha ao clicar no fundo se o clique também começou no fundo (arrastar para selecionar texto não fecha).
  const pressStartedOnBackdrop = useRef(false);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onCloseEditor();
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onCloseEditor]);

  return createPortal(
    <div
      role="presentation"
      onMouseDown={(event) => {
        pressStartedOnBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressStartedOnBackdrop.current && event.target === event.currentTarget) onCloseEditor();
        pressStartedOnBackdrop.current = false;
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/70 p-3 backdrop-blur-sm sm:p-5"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="promotion-form-title"
        className="booking-scrollbar my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#171717] p-4 text-white shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-neutral-400">{editor.template.category}</p>
            <h2 id="promotion-form-title" className="mt-1 text-xl font-semibold">
              {editor.isEditing ? "Editar" : "Ativar"} {editor.template.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onCloseEditor}
            aria-label="Fechar formulário"
            className="grid size-10 shrink-0 touch-manipulation cursor-pointer place-items-center rounded-lg text-neutral-400 transition hover:bg-white/10 hover:text-white"
          >
            <FiX aria-hidden="true" className="size-5" />
          </button>
        </div>

        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
            <PromotionFormFields
              kind={editor.kind}
              values={editor.values}
              errors={editor.errors}
              services={services}
              onChangeField={onChangeField}
            />
            <div className="lg:sticky lg:top-0 lg:self-start">
              <PromotionPreview
                kind={editor.kind}
                title={editor.template.title}
                values={editor.values}
                services={services}
              />
            </div>
          </div>

          {editor.isPaused && (
            <p className="mt-4 text-xs text-neutral-400">
              Esta promoção está desativada e vai continuar assim depois de guardares. Usa “Ativar” no cartão para a
              voltar a aplicar.
            </p>
          )}

          {editor.formError && (
            <p role="alert" className="mt-4 text-sm text-red-300">
              {editor.formError}
            </p>
          )}

          <div className="mt-6 flex flex-col-reverse gap-2 border-t border-white/10 pt-4 sm:flex-row sm:justify-end sm:gap-3 sm:pt-5">
            <button
              type="button"
              onClick={onCloseEditor}
              className="h-11 touch-manipulation cursor-pointer rounded-lg px-4 text-sm font-medium text-neutral-300 transition hover:bg-white/10 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="h-11 touch-manipulation cursor-pointer rounded-lg bg-[#B6FF00] px-4 text-sm font-semibold text-black transition hover:bg-[#c8ff3d]"
            >
              {editor.isEditing ? "Guardar alterações" : "Publicar promoção"}
            </button>
          </div>
        </form>
      </section>
    </div>,
    document.body,
  );
}
