"use client";

import { useServices } from "@/hooks/use-services";
import { ServicesScreen } from "./servicesScreen";

export function ServicesContainer() {
  const {
    services,
    isEditorOpen,
    selectedService,
    createService,
    editService,
    closeEditor,
    saveService,
  } = useServices();

  return (
    <ServicesScreen
      services={services}
      isEditorOpen={isEditorOpen}
      selectedService={selectedService}
      onCreateService={createService}
      onEditService={editService}
      onCloseEditor={closeEditor}
      onSaveService={saveService}
    />
  );
}
