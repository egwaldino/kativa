import { createPortal } from "react-dom";
import { FiBell, FiCalendar, FiClock, FiX } from "react-icons/fi";

type NotificationsModalProps = {
  open: boolean;
  onClose: () => void;
};

export function NotificationsModal({ open, onClose }: NotificationsModalProps) {
  if (!open || typeof document === "undefined") return null;

  const today = new Date();
  const dateLabel = new Intl.DateTimeFormat("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(today);
  const hasDemoReservation = today.getDay() !== 0;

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
        aria-labelledby="notifications-dialog-title"
        className="my-auto max-h-[calc(100dvh-1rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-[#171717] p-4 text-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:p-5 md:p-6">
        <div className="mb-5 flex items-start justify-between gap-3 sm:mb-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-white sm:size-11">
              <FiBell aria-hidden="true" className="size-5" />
            </div>
            <div className="min-w-0">
              <h2 id="notifications-dialog-title" className="text-lg font-semibold sm:text-xl">Notificações</h2>
              <p className="mt-1 truncate text-sm capitalize text-neutral-400">{dateLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar notificações"
            className="grid size-11 shrink-0 touch-manipulation cursor-pointer place-items-center rounded-lg text-neutral-400 transition hover:bg-white/10 hover:text-white sm:size-9">
            <FiX aria-hidden="true" className="size-5" />
          </button>
        </div>

        <h3 className="mb-3 text-sm font-medium text-neutral-300">Reservas de hoje</h3>
        {hasDemoReservation ? (
          <article className="rounded-xl border border-white/10 bg-black/30 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-white">Ana Miguel</p>
                <p className="mt-1 text-sm text-neutral-400">Manicure gel</p>
              </div>
              <span className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#292929] px-2.5 py-1.5 text-sm text-neutral-200">
                <FiClock aria-hidden="true" className="size-4" />
                09:00
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
              <span className="text-xs text-emerald-400">Confirmada · demonstração</span>
              <FiCalendar aria-hidden="true" className="size-4 text-neutral-500" />
            </div>
          </article>
        ) : (
          <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-8 text-center">
            <p className="font-medium text-neutral-200">Sem reservas para hoje</p>
            <p className="mt-1 text-sm text-neutral-500">As novas notificações aparecerão aqui.</p>
          </div>
        )}

        <p className="mt-4 text-xs text-neutral-500">
          Esta lista é demonstrativa; as notificações push serão ligadas numa próxima etapa.
        </p>
        <div className="mt-5 flex justify-end border-t border-white/10 pt-4 sm:mt-6 sm:pt-5">
          <button
            type="button"
            onClick={onClose}
            className="h-11 touch-manipulation cursor-pointer rounded-lg bg-white px-4 text-sm font-semibold text-black transition hover:bg-neutral-200 sm:h-10">
            Fechar
          </button>
        </div>
      </section>
    </div>,
    document.body,
  );
}
