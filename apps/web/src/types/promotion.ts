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
