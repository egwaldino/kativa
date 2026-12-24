import type { FormEvent } from "react";
import { createPortal } from "react-dom";
import { FiCalendar, FiClock, FiX } from "react-icons/fi";
import { useNativePicker } from "@/hooks/use-native-picker";

const fieldClassName = "block appearance-none box-border h-12 w-full min-w-0 max-w-full rounded-lg border border-white/10 bg-black/40 px-3 text-base text-white [min-inline-size:0] [color-scheme:dark] outline-none transition focus:border-white/40";

type PickerFieldType = "date" | "time";
type BlockScheduleModalProps = {
  open: boolean;
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
  timeError: string;
  submitted: boolean;
  datePickerValue: string;
  startTimePickerValue: string;
  endTimePickerValue: string;
  onClose: () => void;
  onSubmit: () => void;
  onDateChange: (value: string) => void;
  onStartTimeChange: (value: string) => void;
  onEndTimeChange: (value: string) => void;
  onReasonChange: (value: string) => void;
  onDatePickerChange: (value: string) => void;
  onStartTimePickerChange: (value: string) => void;
  onEndTimePickerChange: (value: string) => void;
};

function PickerTextField({
  label,
  type,
  value,
  nativeValue,
  onChange,
  onNativeChange,
}: {
  label: string;
  type: PickerFieldType;
  value: string;
  nativeValue: string;
  onChange: (value: string) => void;
  onNativeChange: (value: string) => void;
}) {
  const PickerIcon = type === "date" ? FiCalendar : FiClock;
  const formatHint = type === "date" ? "DD/MM/AAAA" : "HH:MM";
  const { pickerRef, openPicker, handlePickerChange } = useNativePicker(onNativeChange);

  return (
    <label className="block min-w-0 text-sm font-medium text-neutral-300">
      {label}
      <span className="relative mt-2 block w-full min-w-0 max-w-full">
        <input
          required
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={type === "date" ? 10 : 5}
          aria-label={`${label}, formato ${formatHint}`}
          placeholder={formatHint}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${fieldClassName} pr-12 leading-12`}
        />
        <button
          type="button"
          onClick={openPicker}
          aria-label={`Selecionar ${label.toLocaleLowerCase("pt-PT")}`}
          className="absolute right-0 top-1/2 grid size-11 -translate-y-1/2 touch-manipulation cursor-pointer place-items-center rounded-lg text-neutral-300 transition hover:bg-white/10 hover:text-white"
        >
          <PickerIcon aria-hidden="true" className="size-5" />
        </button>
        <input
          ref={pickerRef}
          type={type}
          value={nativeValue}
          onChange={handlePickerChange}
          aria-hidden="true"
          tabIndex={-1}
          className="absolute right-0 top-1/2 size-11 -translate-y-1/2 cursor-pointer opacity-0"
        />
      </span>
    </label>
  );
}

export function BlockScheduleModal({
  open,
  date,
  startTime,
  endTime,
  reason,
  timeError,
  submitted,
  datePickerValue,
  startTimePickerValue,
  endTimePickerValue,
  onClose,
  onSubmit,
  onDateChange,
  onStartTimeChange,
  onEndTimeChange,
  onReasonChange,
  onDatePickerChange,
  onStartTimePickerChange,
  onEndTimePickerChange,
}: BlockScheduleModalProps) {
  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/70 p-2 backdrop-blur-sm sm:p-4"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="block-schedule-title"
        className="my-auto max-h-[calc(100dvh-1rem)] w-full min-w-0 max-w-xl overflow-x-hidden overflow-y-auto rounded-2xl border border-white/10 bg-[#171717] p-4 text-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:p-5 md:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3 sm:mb-6 sm:gap-4">
          <div>
            <p className="mb-1 text-sm text-neutral-400">Agenda</p>
            <h2 id="block-schedule-title" className="text-lg font-semibold sm:text-xl">Bloquear horário</h2>
            <p className="mt-2 text-sm text-neutral-400">Escolhe o período que ficará indisponível para reservas.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="grid size-11 shrink-0 touch-manipulation cursor-pointer place-items-center rounded-lg text-neutral-400 transition hover:bg-white/10 hover:text-white sm:size-9"
          >
            <FiX aria-hidden="true" className="size-5" />
          </button>
        </div>

        <form
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            onSubmit();
          }}
          className="min-w-0"
        >
          <div className="space-y-4">
            <PickerTextField
              label="Data"
              type="date"
              value={date}
              nativeValue={datePickerValue}
              onChange={onDateChange}
              onNativeChange={onDatePickerChange}
            />
            <div className="grid min-w-0 grid-cols-2 gap-2 sm:gap-4">
              <PickerTextField
                label="Hora de início"
                type="time"
                value={startTime}
                nativeValue={startTimePickerValue}
                onChange={onStartTimeChange}
                onNativeChange={onStartTimePickerChange}
              />
              <PickerTextField
                label="Hora de fim"
                type="time"
                value={endTime}
                nativeValue={endTimePickerValue}
                onChange={onEndTimeChange}
                onNativeChange={onEndTimePickerChange}
              />
            </div>
            <label className="block min-w-0 text-sm font-medium text-neutral-300">
              Motivo <span className="font-normal text-neutral-500">(opcional)</span>
              <span className="mt-2 block w-full min-w-0 max-w-full overflow-hidden pr-3">
                <input
                  type="text"
                  value={reason}
                  onChange={(event) => onReasonChange(event.target.value)}
                  placeholder="Ex.: pausa, compromisso..."
                  className={fieldClassName}
                />
              </span>
            </label>
          </div>

          {timeError && <p role="alert" className="mt-3 text-sm text-red-400">{timeError}</p>}
          {submitted && (
            <p role="status" className="mt-4 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-neutral-300">
              Formulário demonstrativo: o bloqueio ainda não é guardado.
            </p>
          )}

          <div className="mt-5 flex flex-col-reverse gap-2 border-t border-white/10 pt-4 sm:mt-6 sm:flex-row sm:justify-end sm:gap-3 sm:pt-5">
            <button
              type="button"
              onClick={onClose}
              className="h-11 touch-manipulation cursor-pointer rounded-lg px-4 text-sm font-medium text-neutral-300 transition hover:bg-white/10 sm:h-10"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="h-11 touch-manipulation cursor-pointer rounded-lg bg-white px-4 text-sm font-semibold text-black transition hover:bg-neutral-200 sm:h-10"
            >
              Guardar bloqueio
            </button>
          </div>
        </form>
      </section>
    </div>,
    document.body,
  );
}
