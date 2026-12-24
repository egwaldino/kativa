import type { Metadata } from "next";
import { SuperAdminSupportScreen } from "@/components/super-admin/dashboard/superAdminSupportScreen";

export const metadata: Metadata = {
  title: "Centro de suporte | TUKWENDA",
  description:
    "Acompanhamento dos pedidos de suporte da TUKWENDA.",
};

export default function SuperAdminSupportPage() {
  return <SuperAdminSupportScreen />;
}
