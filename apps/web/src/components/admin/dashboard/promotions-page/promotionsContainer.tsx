"use client";

import { usePromotions } from "@/hooks/use-promotions";
import { PromotionsScreen } from "./promotionsScreen";

export function PromotionsContainer() {
  const {
    promotions,
    categories,
    selectedCategory,
    activeIds,
    availableCount,
    activeCount,
    categoryCount,
    selectCategory,
    togglePromotion,
  } = usePromotions();

  return (
    <PromotionsScreen
      promotions={promotions}
      categories={categories}
      selectedCategory={selectedCategory}
      activeIds={activeIds}
      availableCount={availableCount}
      activeCount={activeCount}
      categoryCount={categoryCount}
      onSelectCategory={selectCategory}
      onTogglePromotion={togglePromotion}
    />
  );
}
