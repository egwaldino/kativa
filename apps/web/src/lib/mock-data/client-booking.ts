import type { ClientBookingService } from "@/types/client-booking";

export const clientBookingServices: ClientBookingService[] = [
  {
    id: "unhas-de-gel",
    name: "UNHAS DE GEL",
    price: 2500,
    duration: 30,
    image: "/images/client-booking/booking-1.jpg",
    galleryImages: [
      "/images/client-booking/booking-1.jpg",
      "/images/client-booking/christmas-nails-2.png",
      "/images/client-booking/christmas-nails-3.png",
    ],
  },
  {
    id: "unhas-de-natal",
    name: "UNHAS DE NATAL",
    price: 5000,
    duration: 35,
    image: "/images/client-booking/booking-3.jpg",
  },
  {
    id: "gelinho",
    name: "GELINHO",
    price: 3000,
    duration: 25,
    image: "/images/client-booking/booking-7.jpg",
  },
];
