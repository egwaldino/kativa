"use client";

import { usePromotions } from "@/hooks/use-promotions";
import { PromotionsScreen } from "./promotionsScreen";

export function PromotionsContainer() {
  const {
    items,
    categories,
    selectedCategory,
    isLoaded,
    services,
    summary,
    editor,
    selectCategory,
    openEditor,
    closeEditor,
    changeField,
    submit,
    listError,
    deactivatePromotion,
    reactivatePromotion,
  } = usePromotions();

  return (
    <PromotionsScreen
      items={items}
      categories={categories}
      selectedCategory={selectedCategory}
      isLoaded={isLoaded}
      services={services}
      summary={summary}
      editor={editor}
      listError={listError}
      onSelectCategory={selectCategory}
      onOpenEditor={openEditor}
      onCloseEditor={closeEditor}
      onChangeField={changeField}
      onSubmit={submit}
      onDeactivate={deactivatePromotion}
      onReactivate={reactivatePromotion}
    />
  );
}
