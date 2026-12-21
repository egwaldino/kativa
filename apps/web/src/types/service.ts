export type Service = {
  name: string;
  description: string;
  duration: number;
  price: string;
  image: string;
  imageDescription: string;
};

export type ServicesScreenProps = {
  services: Service[];
  isEditorOpen: boolean;
  selectedService: Service | null;
  onCreateService: () => void;
  onEditService: (service: Service) => void;
  onCloseEditor: () => void;
  onSaveService: () => void;
};
