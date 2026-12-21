export type Client = {
  name: string;
  whatsapp: string;
  lastReservation: string;
  lastService: string;
  reservations: number;
};

export type ClientsScreenProps = {
  query: string;
  setQuery: (value: string) => void;
  copiedPhone: string | null;
  filteredClients: Client[];
  copyWhatsApp: (phone: string) => void;
};
