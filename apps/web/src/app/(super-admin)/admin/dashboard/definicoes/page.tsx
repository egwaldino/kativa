import type { Metadata } from "next";
import { SuperAdminSettingsScreen } from "@/components/super-admin/dashboard/superAdminSettingsScreen";

export const metadata: Metadata = {
  title: "Definições | KATIVA Super Admin",
  description: "Definições da plataforma e categorias KATIVA.",
};

export default function SuperAdminSettingsPage() {
  return <SuperAdminSettingsScreen />;
}
