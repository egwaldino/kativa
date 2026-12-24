import { MESSAGE_MAX_LENGTH } from "@/lib/promotion-form";
import { formatKwanzas } from "@/lib/format-money";
import type { ReactNode } from "react";
import type { PromotionFormField, PromotionFormFieldsProps, PromotionWeekday } from "@/types/promotion";

const inputClass =
  "h-11 w-full min-w-0 rounded-lg border bg-black px-3 text-base font-normal text-white outline-none placeholder:text-neutral-500 focus:border-white/40 sm:text-sm";

// Segunda a domingo, como no resto da aplicação.
const weekdayOptions: { value: PromotionWeekday; short: string; name: string }[] = [
  { value: 1, short: "Seg", name: "Segunda-feira" },
  { value: 2, short: "Ter", name: "Terça-feira" },
  { value: 3, short: "Qua", name: "Quarta-feira" },
  { value: 4, short: "Qui", name: "Quinta-feira" },
  { value: 5, short: "Sex", name: "Sexta-feira" },
  { value: 6, short: "Sáb", name: "Sábado" },
  { value: 0, short: "Dom", name: "Domingo" },
];

function borderFor(error?: string) {
  return error ? "border-red-400/70" : "border-white/10";
}

function FieldError({ field, error }: { field: PromotionFormField; error?: string }) {
  if (!error) return null;
  return (
    <p id={`promotion-${field}-error`} role="alert" className="text-xs font-normal text-red-300">
      {error}
    </p>
  );
}

// Etiqueta, campo e erro lado a lado: o erro não entra no nome acessível do campo.
function Field({
  field,
  label,
  error,
  hint,
  children,
}: {
  field: PromotionFormField;
  label: string;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={`promotion-${field}`} className="text-sm font-medium text-neutral-200">
          {label}
        </label>
        {hint}
      </div>
      {children}
      <FieldError field={field} error={error} />
    </div>
  );
}

function describedBy(field: PromotionFormField, error?: string) {
  return error ? `promotion-${field}-error` : undefined;
}

export function PromotionFormFields({ kind, values, errors, services, onChangeField }: PromotionFormFieldsProps) {
  function toggleService(id: string) {
    const next = values.serviceIds.includes(id)
      ? values.serviceIds.filter((serviceId) => serviceId !== id)
      : [...values.serviceIds, id];
    onChangeField("serviceIds", next);
  }

  function toggleWeekday(day: PromotionWeekday) {
    const next = values.weekdays.includes(day)
      ? values.weekdays.filter((weekday) => weekday !== day)
      : [...values.weekdays, day];
    onChangeField("weekdays", next);
  }

  return (
    <div className="space-y-4">
      <Field field="discountPercent" label="Desconto (%)" error={errors.discountPercent}>
        <input
          id="promotion-discountPercent"
          autoFocus
          inputMode="numeric"
          value={values.discountPercent}
          onChange={(event) => onChangeField("discountPercent", event.target.value)}
          aria-invalid={Boolean(errors.discountPercent)}
          aria-describedby={describedBy("discountPercent", errors.discountPercent)}
          className={`${inputClass} ${borderFor(errors.discountPercent)}`}
        />
      </Field>

      <fieldset className="space-y-2" aria-describedby={describedBy("serviceIds", errors.serviceIds)}>
        <legend className="mb-2 text-sm font-medium text-neutral-200">Serviços abrangidos</legend>
        <label className="flex min-h-11 items-center gap-3 rounded-lg border border-white/10 px-3 text-sm text-neutral-200">
          <input
            type="checkbox"
            checked={values.allServices}
            onChange={(event) => onChangeField("allServices", event.target.checked)}
            className="size-4 accent-[#B6FF00]"
          />
          Todos os serviços
        </label>
        {!values.allServices && (
          <div className="space-y-2">
            {services.map((service) => (
              <label
                key={service.id}
                className="flex min-h-11 items-center gap-3 rounded-lg border border-white/10 px-3 text-sm text-neutral-200"
              >
                <input
                  type="checkbox"
                  checked={values.serviceIds.includes(service.id)}
                  onChange={() => toggleService(service.id)}
                  className="size-4 accent-[#B6FF00]"
                />
                <span className="min-w-0 flex-1 truncate">{service.name}</span>
                <span className="shrink-0 text-xs text-neutral-500">AOA {formatKwanzas(service.price)}</span>
              </label>
            ))}
          </div>
        )}
        <FieldError field="serviceIds" error={errors.serviceIds} />
      </fieldset>

      {kind === "oferta-por-periodo" && (
        <Field field="startDate" label="Data de início" error={errors.startDate}>
          <input
            id="promotion-startDate"
            type="date"
            value={values.startDate}
            onChange={(event) => onChangeField("startDate", event.target.value)}
            aria-invalid={Boolean(errors.startDate)}
            aria-describedby={describedBy("startDate", errors.startDate)}
            className={`${inputClass} ${borderFor(errors.startDate)}`}
          />
        </Field>
      )}

      {kind === "horario-tranquilo" && (
        <>
          <fieldset className="space-y-2" aria-describedby={describedBy("weekdays", errors.weekdays)}>
            <legend className="mb-2 text-sm font-medium text-neutral-200">Dias da semana</legend>
            <div className="flex flex-wrap gap-2">
              {weekdayOptions.map((option) => {
                const selected = values.weekdays.includes(option.value);
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    aria-label={option.name}
                    onClick={() => toggleWeekday(option.value)}
                    className={`h-10 min-w-12 px-2 touch-manipulation cursor-pointer rounded-lg text-sm font-semibold transition ${selected ? "bg-[#B6FF00] text-black" : "border border-white/10 text-neutral-400 hover:bg-white/[0.06] hover:text-white"}`}
                  >
                    {option.short}
                  </button>
                );
              })}
            </div>
            <FieldError field="weekdays" error={errors.weekdays} />
          </fieldset>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <Field field="startTime" label="Hora de início" error={errors.startTime}>
              <input
                id="promotion-startTime"
                type="time"
                value={values.startTime}
                onChange={(event) => onChangeField("startTime", event.target.value)}
                aria-invalid={Boolean(errors.startTime)}
                aria-describedby={describedBy("startTime", errors.startTime)}
                className={`${inputClass} ${borderFor(errors.startTime)}`}
              />
            </Field>
            <Field field="endTime" label="Hora de fim" error={errors.endTime}>
              <input
                id="promotion-endTime"
                type="time"
                value={values.endTime}
                onChange={(event) => onChangeField("endTime", event.target.value)}
                aria-invalid={Boolean(errors.endTime)}
                aria-describedby={describedBy("endTime", errors.endTime)}
                className={`${inputClass} ${borderFor(errors.endTime)}`}
              />
            </Field>
          </div>
        </>
      )}

      <Field
        field="endDate"
        label={kind === "oferta-por-periodo" ? "Data de fim" : "Data de fim (opcional)"}
        error={errors.endDate}
      >
        <input
          id="promotion-endDate"
          type="date"
          value={values.endDate}
          onChange={(event) => onChangeField("endDate", event.target.value)}
          aria-invalid={Boolean(errors.endDate)}
          aria-describedby={describedBy("endDate", errors.endDate)}
          className={`${inputClass} ${borderFor(errors.endDate)}`}
        />
      </Field>

      <Field
        field="message"
        label="Mensagem curta (opcional)"
        error={errors.message}
        hint={
          <span className="text-xs font-normal text-neutral-500">
            {values.message.length}/{MESSAGE_MAX_LENGTH}
          </span>
        }
      >
        <textarea
          id="promotion-message"
          rows={2}
          value={values.message}
          onChange={(event) => onChangeField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message", errors.message)}
          placeholder="Ex.: Desconto de boas-vindas"
          className={`w-full resize-none rounded-lg border bg-black px-3 py-2.5 text-base font-normal text-white outline-none placeholder:text-neutral-500 focus:border-white/40 sm:text-sm ${borderFor(errors.message)}`}
        />
      </Field>
    </div>
  );
}
