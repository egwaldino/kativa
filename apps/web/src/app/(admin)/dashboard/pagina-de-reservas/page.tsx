import type { Metadata } from "next";
import { BookingPageContainer } from "@/components/admin/dashboard/booking-page/bookingPageContainer";

export const metadata: Metadata = {
  title: "Página de reservas - Tukwenda",
  description: "Personaliza e pré-visualiza a página pública de reservas.",
};

export default function BookingPageSettings() {
  return <BookingPageContainer />;
}
