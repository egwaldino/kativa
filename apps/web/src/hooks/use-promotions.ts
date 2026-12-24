"use client";

import { useState } from "react";
import { demoPromotions } from "@/lib/mock-data/promotions";
import type { PromotionCategoryFilter } from "@/types/promotion";

const categories: PromotionCategoryFilter[] = [
  "Todas",
  ...Array.from(new Set(demoPromotions.map((promotion) => promotion.category))),
];

export function usePromotions() {
  const [selectedCategory, setSelectedCategory] = useState<PromotionCategoryFilter>("Todas");
  const [activeIds, setActiveIds] = useState<string[]>([]);

  const promotions =
    selectedCategory === "Todas"
      ? demoPromotions
      : demoPromotions.filter((promotion) => promotion.category === selectedCategory);

  function togglePromotion(id: string) {
    setActiveIds((current) =>
      current.includes(id) ? current.filter((activeId) => activeId !== id) : [...current, id],
    );
  }

  return {
    promotions,
    categories,
    selectedCategory,
    activeIds,
    availableCount: demoPromotions.length,
    activeCount: activeIds.length,
    categoryCount: categories.length - 1,
    selectCategory: setSelectedCategory,
    togglePromotion,
  };
}
