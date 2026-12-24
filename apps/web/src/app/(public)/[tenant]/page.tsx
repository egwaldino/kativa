import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/client/booking/booking-flow";

export const metadata: Metadata = {
  title: "Reservas - Tukwenda",
  description: "Marca um serviço no teu estabelecimento favorito.",
};

export default function PublicEstablishmentPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-black" />}>
      <TenantBooking params={params} />
    </Suspense>
  );
}

async function TenantBooking({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  return <BookingFlow tenant={tenant} />;
}
