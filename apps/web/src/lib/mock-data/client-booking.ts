import type { ClientBookingService } from "@/types/client-booking";

export const clientBookingServices: ClientBookingService[] = [
  {
    name: "UNHAS DE GEL",
    price: "2.500",
    duration: 30,
    image: "/images/client-booking/booking-1.jpg",
    galleryImages: [
      "/images/client-booking/booking-1.jpg",
      "/images/client-booking/christmas-nails-2.png",
      "/images/client-booking/christmas-nails-3.png",
    ],
  },
  {
    name: "UNHAS DE NATAL",
    price: "5.000",
    duration: 35,
    image: "/images/client-booking/booking-3.jpg",
  },
  {
    name: "GELINHO",
    price: "3.000",
    duration: 25,
    image: "/images/client-booking/booking-7.jpg",
  },
];
