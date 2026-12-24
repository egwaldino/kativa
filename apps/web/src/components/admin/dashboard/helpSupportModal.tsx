import { useState } from "react";
import { createPortal } from "react-dom";
import { FiCalendar, FiMessageCircle, FiPhone, FiX } from "react-icons/fi";

type HelpSupportModalProps = {
  open: boolean;
  onClose: () => void;
};

const actionClassName =
  "flex min-h-12 w-full touch-manipulation cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 px-3 text-sm font-medium text-neutral-200 transition hover:bg-white/10 sm:px-4";

export function HelpSupportModal({ open, onClose }: HelpSupportModalProps) {
  const [message, setMessage] = useState("");

  if (!open || typeof document === "undefined") return null;

  function closeModal() {
    setMessage("");
    onClose();
  }

  function showUnavailableMessage() {
    setMessage("Os canais de contacto serão configurados em breve.");
  }

  return createPortal(
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/60 p-2 backdrop-blur-sm sm:p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-support-title"
        className="relative my-auto max-h-[calc(100dvh-1rem)] w-full max-w-sm overflow-y-auto rounded-2xl border border-white/10 bg-[#171717] px-4 pb-5 pt-7 text-center text-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:px-6 sm:pb-6">
        <button
          type="button"
          onClick={closeModal}
          aria-label="Fechar modal"
          className="absolute right-2 top-2 grid size-11 touch-manipulation cursor-pointer place-items-center rounded-full text-neutral-400 transition hover:bg-white/10 hover:text-white sm:right-3 sm:top-3 sm:size-9">
          <FiX aria-hidden="true" className="size-5" />
        </button>

        <div className="mb-6 text-lg font-bold tracking-[0.2em] text-white">
          TUKWENDA
        </div>

        <h2 id="help-support-title" className="text-lg font-semibold">
          Precisa de ajuda?
        </h2>
        <p className="mt-1 text-sm text-neutral-400">
          Fale com a equipa TUKWENDA.
        </p>

        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={showUnavailableMessage}
            className="flex min-h-12 w-full touch-manipulation cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-3 text-sm font-semibold text-black transition hover:bg-neutral-200 sm:px-4">
            <FiMessageCircle aria-hidden="true" className="size-4" />
            Converse connosco
          </button>
          <button
            type="button"
            onClick={showUnavailableMessage}
            className={actionClassName}>
            <FiPhone aria-hidden="true" className="size-4" />
            Ligar para o suporte
          </button>
          <button
            type="button"
            onClick={showUnavailableMessage}
            className={actionClassName}>
            <FiCalendar aria-hidden="true" className="size-4" />
            Agendar com um especialista
          </button>
        </div>

        {message ? (
          <p role="status" className="mt-4 text-xs text-neutral-400">
            {message}
          </p>
        ) : null}
      </section>
    </div>,
    document.body,
  );
}
