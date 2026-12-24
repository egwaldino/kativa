import type { CalendarController } from "@fullcalendar/react";
import type { ClientServiceOffer, PriceResult, PublishedPromotion } from "@/types/promotion";
import type { Reservation } from "@/types/reservation";

export type ClientBookingService = {
  id: string;
  name: string;
  price: number;
  duration: number;
  image: string;
  galleryImages?: string[];
};

export type ClientHomeProps = {
  services: ClientBookingService[];
  promotions: PublishedPromotion[];
  offerFor: (service: ClientBookingService) => ClientServiceOffer;
  onBook: (service: ClientBookingService) => void;
};

export type PromotionsBannerProps = {
  promotions: PublishedPromotion[];
};

export type PriceWithDiscountProps = {
  original: number;
  total: number;
  className?: string;
};

export type ReservationPriceSummaryProps = {
  reservation: Reservation;
};

export type DateTimeScreenProps = {
  month: Date;
  setMonth: (value: Date) => void;
  day: number;
  setDay: (value: number) => void;
  time: string;
  setTime: (value: string) => void;
  service: ClientBookingService;
  price: PriceResult;
  slotDiscounts: Record<string, number>; // percentagem de desconto por horário
  now: Date | null;
  calendarController: CalendarController;
};

export type DetailsScreenProps = {
  name: string;
  setName: (value: string) => void;
  phone: string;
  setPhone: (value: string) => void;
  service: ClientBookingService;
  price: PriceResult;
  conditionNotes: string[];
  month: Date;
  day: number;
  time: string;
};

export type ConfirmedScreenProps = {
  reservation: Reservation;
  reservationId: string;
  copied: boolean;
  onCopy: () => void;
  onHome: () => void;
};

export type ClientHomeNavbarProps = {
  searchOpen: boolean;
  searchQuery: string;
  onOpenSearch: () => void;
  onCloseSearch: () => void;
  onSearchQueryChange: (value: string) => void;
};
