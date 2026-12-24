import type { Metadata } from "next";
import { ClientsContainer } from "@/components/admin/dashboard/clients-page/clientsPage";

export const metadata: Metadata = {
  title: "Clientes - Tukwenda",
  description: "Contactos e histórico de reservas dos clientes.",
};

export default function ClientsPage() {
  return <ClientsContainer />;
}
