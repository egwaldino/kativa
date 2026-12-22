import type { Metadata } from "next";
import { SuperAdminSupportScreen } from "@/components/super-admin/dashboard/superAdminSupportScreen";

export const metadata: Metadata = {
  title: "Centro de suporte | KATIVA Super Admin",
  description: "Acompanhamento demonstrativo de pedidos de suporte da KATIVA.",
};

export default function SuperAdminSupportPage() {
  return <SuperAdminSupportScreen />;
}
