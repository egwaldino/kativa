export type ClientBookingService = {
  name: string;
  price: string;
  duration: number;
  image: string;
  galleryImages?: string[];
};

export type ClientHomeProps = {
  services: ClientBookingService[];
  onBook: (service: ClientBookingService) => void;
};

export type ClientHomeNavbarProps = {
  searchOpen: boolean;
  searchQuery: string;
  onOpenSearch: () => void;
  onCloseSearch: () => void;
  onSearchQueryChange: (value: string) => void;
};
