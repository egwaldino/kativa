"use client";

import { useState } from "react";
import { demoPromotions } from "@/lib/mock-data/promotions";
import { demoServices } from "@/lib/mock-data/services";
import {
  configToFormValues,
  formValuesToConfig,
  suggestedFormValues,
  validatePromotionForm,
} from "@/lib/promotion-form";
import { getPromotionStatus, todayInLuanda } from "@/lib/promotion-pricing";
import { savePublishedPromotions } from "@/services/promotion-service";
import { usePublishedPromotions } from "./use-published-promotions";
import type {
  PromotionCategoryFilter,
  PromotionEditorState,
  PromotionFormField,
  PromotionFormValues,
  PromotionListItem,
  PublishedPromotion,
} from "@/types/promotion";

const SAVE_ERROR = "Não foi possível guardar neste navegador. Tenta novamente.";

const categories: PromotionCategoryFilter[] = [
  "Todas",
  ...Array.from(new Set(demoPromotions.map((promotion) => promotion.category))),
];

const services = demoServices.map(({ id, name, price }) => ({ id, name, price }));

export function usePromotions() {
  const { promotions: published, isLoaded } = usePublishedPromotions();
  const today = isLoaded ? todayInLuanda() : "";
  const [selectedCategory, setSelectedCategory] = useState<PromotionCategoryFilter>("Todas");
  const [editor, setEditor] = useState<PromotionEditorState | null>(null);
  const [listError, setListError] = useState<string | null>(null);

  const allItems: PromotionListItem[] = demoPromotions.map((template) => {
    const current = published.find((promotion) => promotion.id === template.id) ?? null;
    const status = !template.kind ? "em-breve" : current ? getPromotionStatus(current, today) : "inativa";
    return { template, published: current, status };
  });

  const items = allItems.filter(
    (item) => selectedCategory === "Todas" || item.template.category === selectedCategory,
  );

  const summary = {
    available: allItems.filter((item) => item.status !== "em-breve").length,
    active: allItems.filter((item) => item.status === "ativa").length,
    comingSoon: allItems.filter((item) => item.status === "em-breve").length,
  };

  function openEditor(templateId: string) {
    const template = demoPromotions.find((promotion) => promotion.id === templateId);
    if (!template?.kind) return;
    const current = published.find((promotion) => promotion.id === templateId);
    setListError(null);
    setEditor({
      template,
      kind: template.kind,
      isEditing: Boolean(current),
      isPaused: current?.state === "pausada",
      values: current ? configToFormValues(current.config) : suggestedFormValues(template.kind, today),
      errors: {},
      attempted: false,
      formError: null,
    });
  }

  function closeEditor() {
    setEditor(null);
  }

  function changeField<K extends PromotionFormField>(field: K, value: PromotionFormValues[K]) {
    setEditor((current) => {
      if (!current) return current;
      const values = { ...current.values, [field]: value };
      // Depois da primeira tentativa de publicar, os erros acompanham o que se escreve.
      const errors = current.attempted ? validatePromotionForm(current.kind, values, today) : current.errors;
      return { ...current, values, errors, formError: null };
    });
  }

  function submit() {
    if (!editor) return;
    const errors = validatePromotionForm(editor.kind, editor.values, today);
    if (Object.keys(errors).length > 0) {
      setEditor({ ...editor, errors, attempted: true });
      return;
    }

    const existing = published.find((promotion) => promotion.id === editor.template.id);
    const next: PublishedPromotion = {
      id: editor.template.id,
      kind: editor.kind,
      title: editor.template.title,
      state: existing?.state ?? "ativa",
      config: formValuesToConfig(editor.kind, editor.values),
    };
    const list = existing ? published.map((item) => (item.id === next.id ? next : item)) : [...published, next];

    if (!savePublishedPromotions(list)) {
      setEditor((current) => (current ? { ...current, formError: SAVE_ERROR } : current));
      return;
    }
    setEditor(null);
  }

  // Desativar mantém a configuração; só deixa de aplicar o desconto até ser ativada de novo.
  function setState(templateId: string, state: PublishedPromotion["state"]) {
    const saved = savePublishedPromotions(
      published.map((item) => (item.id === templateId ? { ...item, state } : item)),
    );
    setListError(saved ? null : SAVE_ERROR);
  }

  return {
    items,
    categories,
    selectedCategory,
    isLoaded,
    services,
    summary,
    editor,
    listError,
    selectCategory: setSelectedCategory,
    openEditor,
    closeEditor,
    changeField,
    submit,
    deactivatePromotion: (templateId: string) => setState(templateId, "pausada"),
    reactivatePromotion: (templateId: string) => setState(templateId, "ativa"),
  };
}
