export type PromotionCategory =
  | "Primeira visita"
  | "Sazonal"
  | "Fidelização"
  | "Pacote de serviços";

export type PromotionIcon = "heart" | "calendar" | "star" | "tag" | "gift" | "clock" | "users";

export type Promotion = {
  id: string;
  category: PromotionCategory;
  title: string;
  description: string;
  offer: string;
  detail: string;
  icon: PromotionIcon;
  popular: boolean;
  kind: PromotionKind | null; // null = ainda não disponível ("Em breve")
};

export type PromotionCategoryFilter = PromotionCategory | "Todas";

// ---- Promoções publicadas pelo estabelecimento ----

export type PromotionKind = "primeira-visita" | "oferta-por-periodo" | "horario-tranquilo";

// "inativa" = ainda não publicada; "terminada" é derivada da data de fim.
export type PromotionStatus = "inativa" | "ativa" | "pausada" | "terminada";

// 0 = domingo ... 6 = sábado
export type PromotionWeekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type PromotionConfig = {
  discountPercent: number;
  serviceIds: string[] | "todos";
  startDate: string | null; // "AAAA-MM-DD"
  endDate: string | null; // "AAAA-MM-DD"
  weekdays: PromotionWeekday[];
  startTime: string | null; // "HH:mm"
  endTime: string | null; // "HH:mm"
  message: string;
};

export type PublishedPromotion = {
  id: string;
  kind: PromotionKind;
  title: string;
  state: "ativa" | "pausada";
  config: PromotionConfig;
};

export type PriceContext = {
  serviceId: string;
  price: number;
  date: string; // data do serviço, hora de Luanda: "AAAA-MM-DD"
  time: string; // hora do serviço, hora de Luanda: "HH:mm"
  isFirstVisit: boolean;
};

export type PriceResult = {
  originalPrice: number;
  discountAmount: number;
  total: number;
  promotion: { id: string; title: string; discountPercent: number } | null;
};

// Oferta mostrada ao cliente num serviço, antes de escolher data e hora.
export type ClientServiceOffer = {
  price: PriceResult; // desconto que já vale sem condições de dia, hora ou cliente
  notes: string[]; // outras promoções que dependem de condições, ex.: "20% · Ter a qui, das 09:00 às 12:00"
};

// ---- Formulário e lista do dashboard ----

export type PromotionFormValues = {
  discountPercent: string;
  allServices: boolean;
  serviceIds: string[];
  startDate: string;
  endDate: string;
  weekdays: PromotionWeekday[];
  startTime: string;
  endTime: string;
  message: string;
};

export type PromotionFormField = keyof PromotionFormValues;

export type PromotionFormErrors = Partial<Record<PromotionFormField, string>>;

export type PromotionServiceOption = {
  id: string;
  name: string;
  price: number;
};

export type PromotionItemStatus = PromotionStatus | "em-breve";

export type PromotionListItem = {
  template: Promotion;
  published: PublishedPromotion | null;
  status: PromotionItemStatus;
};

export type PromotionEditorState = {
  template: Promotion;
  kind: PromotionKind;
  isEditing: boolean;
  isPaused: boolean; // a promoção em edição está pausada e vai continuar pausada ao guardar
  values: PromotionFormValues;
  errors: PromotionFormErrors;
  attempted: boolean;
  formError: string | null;
};

export type PromotionChangeField = <K extends PromotionFormField>(field: K, value: PromotionFormValues[K]) => void;

export type PromotionsScreenProps = {
  items: PromotionListItem[];
  categories: PromotionCategoryFilter[];
  selectedCategory: PromotionCategoryFilter;
  isLoaded: boolean;
  services: PromotionServiceOption[];
  editor: PromotionEditorState | null;
  listError: string | null; // falha ao pausar, retomar ou desativar
  onSelectCategory: (category: PromotionCategoryFilter) => void;
  onOpenEditor: (templateId: string) => void;
  onCloseEditor: () => void;
  onChangeField: PromotionChangeField;
  onSubmit: () => void;
  onDeactivate: (templateId: string) => void;
  onReactivate: (templateId: string) => void;
};

export type PromotionCardProps = {
  item: PromotionListItem;
  services: PromotionServiceOption[];
  disabled: boolean;
  onActivate: (templateId: string) => void; // abre o formulário
  onDeactivate: (templateId: string) => void;
  onReactivate: (templateId: string) => void;
};

export type PromotionFormFieldsProps = {
  kind: PromotionKind;
  values: PromotionFormValues;
  errors: PromotionFormErrors;
  services: PromotionServiceOption[];
  onChangeField: PromotionChangeField;
};

export type PromotionPreviewProps = {
  kind: PromotionKind;
  title: string;
  values: PromotionFormValues;
  services: PromotionServiceOption[];
};

export type PromotionFormModalProps = {
  editor: PromotionEditorState;
  services: PromotionServiceOption[];
  onCloseEditor: () => void;
  onChangeField: PromotionChangeField;
  onSubmit: () => void;
};
