"use client";

import { useState } from "react";
import { demoServices } from "@/lib/mock-data/services";
import type { Service } from "@/types/service";

export function useServices() {
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  function createService() {
    setSelectedService(null);
    setIsEditorOpen(true);
  }

  function editService(service: Service) {
    setSelectedService(service);
    setIsEditorOpen(true);
  }

  function closeEditor() {
    setIsEditorOpen(false);
  }

  return {
    services: demoServices,
    isEditorOpen,
    selectedService,
    createService,
    editService,
    closeEditor,
    saveService: closeEditor,
  };
}
