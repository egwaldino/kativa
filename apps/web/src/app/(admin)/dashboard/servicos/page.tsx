import type { Metadata } from "next";
import { ServicesContainer } from "@/components/admin/dashboard/services-page/servicesContainer";

export const metadata: Metadata = {
  title: "Serviços - Tukwenda",
  description: "Catálogo, preços e duração dos serviços do estabelecimento.",
};

export default function ServicesPage() {
  return <ServicesContainer />;
}
