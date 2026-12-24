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
};

export type PromotionCategoryFilter = PromotionCategory | "Todas";

export type PromotionsScreenProps = {
  promotions: Promotion[];
  categories: PromotionCategoryFilter[];
  selectedCategory: PromotionCategoryFilter;
  activeIds: string[];
  availableCount: number;
  activeCount: number;
  categoryCount: number;
  onSelectCategory: (category: PromotionCategoryFilter) => void;
  onTogglePromotion: (id: string) => void;
};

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
