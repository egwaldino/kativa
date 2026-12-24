import type {
  PromotionConfig,
  PromotionFormErrors,
  PromotionFormValues,
  PromotionKind,
  PromotionServiceOption,
} from "@/types/promotion";

export const MESSAGE_MAX_LENGTH = 80;

// Soma dias a uma data "AAAA-MM-DD". Usa UTC só para o fuso do browser não deslocar o dia.
export function addDays(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

export function suggestedFormValues(kind: PromotionKind, today: string): PromotionFormValues {
  const base: PromotionFormValues = {
    discountPercent: "10",
    allServices: true,
    serviceIds: [],
    startDate: "",
    endDate: "",
    weekdays: [],
    startTime: "",
    endTime: "",
    message: "",
  };

  switch (kind) {
    case "primeira-visita":
      return { ...base, message: "Desconto de boas-vindas na tua primeira visita." };
    case "oferta-por-periodo":
      return {
        ...base,
        discountPercent: "15",
        startDate: today,
        endDate: addDays(today, 7),
        message: "Oferta por tempo limitado. Marca já!",
      };
    case "horario-tranquilo":
      return {
        ...base,
        discountPercent: "20",
        weekdays: [2, 3, 4],
        startTime: "09:00",
        endTime: "12:00",
        message: "Desconto nos horários mais calmos da semana.",
      };
  }
}

export function validatePromotionForm(
  kind: PromotionKind,
  values: PromotionFormValues,
  today: string,
): PromotionFormErrors {
  const errors: PromotionFormErrors = {};

  const percent = Number(values.discountPercent);
  if (!/^\d+$/.test(values.discountPercent.trim()) || percent < 1 || percent > 100) {
    errors.discountPercent = "Indica um desconto inteiro entre 1 e 100.";
  }

  if (!values.allServices && values.serviceIds.length === 0) {
    errors.serviceIds = "Escolhe pelo menos um serviço.";
  }

  if (values.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `A mensagem pode ter no máximo ${MESSAGE_MAX_LENGTH} caracteres.`;
  }

  if (kind === "oferta-por-periodo") {
    if (!values.startDate) errors.startDate = "Indica a data de início.";
    if (!values.endDate) errors.endDate = "Indica a data de fim.";
    if (values.startDate && values.endDate && values.endDate < values.startDate) {
      errors.endDate = "A data de fim não pode ser anterior ao início.";
    }
  }

  if (values.endDate && values.endDate < today && !errors.endDate) {
    errors.endDate = "A data de fim não pode estar no passado.";
  }

  if (kind === "horario-tranquilo") {
    if (values.weekdays.length === 0) errors.weekdays = "Escolhe pelo menos um dia da semana.";
    if (!values.startTime) errors.startTime = "Indica a hora de início.";
    if (!values.endTime) errors.endTime = "Indica a hora de fim.";
    if (values.startTime && values.endTime && values.endTime <= values.startTime) {
      errors.endTime = "A hora de fim tem de ser depois da hora de início.";
    }
  }

  return errors;
}

// Só guarda os campos que fazem sentido para o tipo de promoção.
export function formValuesToConfig(kind: PromotionKind, values: PromotionFormValues): PromotionConfig {
  const isPeriod = kind === "oferta-por-periodo";
  const isSchedule = kind === "horario-tranquilo";
  return {
    discountPercent: Number(values.discountPercent),
    serviceIds: values.allServices ? "todos" : values.serviceIds,
    startDate: isPeriod ? values.startDate || null : null,
    endDate: values.endDate || null,
    weekdays: isSchedule ? [...values.weekdays].sort((a, b) => a - b) : [],
    startTime: isSchedule ? values.startTime || null : null,
    endTime: isSchedule ? values.endTime || null : null,
    message: values.message.trim(),
  };
}

export function configToFormValues(config: PromotionConfig): PromotionFormValues {
  return {
    discountPercent: String(config.discountPercent),
    allServices: config.serviceIds === "todos",
    serviceIds: config.serviceIds === "todos" ? [] : config.serviceIds,
    startDate: config.startDate ?? "",
    endDate: config.endDate ?? "",
    weekdays: config.weekdays,
    startTime: config.startTime ?? "",
    endTime: config.endTime ?? "",
    message: config.message,
  };
}

export function coveredServices(config: PromotionConfig, services: PromotionServiceOption[]): PromotionServiceOption[] {
  return config.serviceIds === "todos"
    ? services
    : services.filter((service) => config.serviceIds.includes(service.id));
}
