import { FiLogOut, FiX } from "react-icons/fi";
import { createPortal } from "react-dom";

type LogoutModalProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function LogoutModal({ open, onClose, onConfirm }: LogoutModalProps) {
  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/70 p-2 backdrop-blur-sm sm:p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-dialog-title"
        aria-describedby="logout-dialog-description"
        className="my-auto max-h-[calc(100dvh-1rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-[#171717] p-4 text-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:p-5 md:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="grid size-11 place-items-center rounded-xl bg-white/10 text-neutral-100">
            <FiLogOut aria-hidden="true" className="size-5" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="grid size-11 touch-manipulation cursor-pointer place-items-center rounded-lg text-neutral-400 transition hover:bg-white/10 hover:text-white sm:size-9">
            <FiX aria-hidden="true" className="size-5" />
          </button>
        </div>
        <h2 id="logout-dialog-title" className="text-xl font-semibold">Sair da conta?</h2>
        <p id="logout-dialog-description" className="mt-2 text-sm leading-6 text-neutral-400">
          Tens a certeza de que pretendes terminar a sessão neste estabelecimento?
        </p>
        <div className="mt-5 flex flex-col-reverse gap-2 sm:mt-6 sm:flex-row sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-11 touch-manipulation cursor-pointer rounded-lg px-4 text-sm font-medium text-neutral-300 transition hover:bg-white/10 sm:h-10">
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-11 touch-manipulation cursor-pointer rounded-lg bg-white px-4 text-sm font-semibold text-black transition hover:bg-neutral-200 sm:h-10">
            Sair da conta
          </button>
        </div>
      </section>
    </div>,
    document.body,
  );
}
