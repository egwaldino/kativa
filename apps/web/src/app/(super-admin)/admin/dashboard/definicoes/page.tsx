import type { Metadata } from "next";
import { SuperAdminSettingsScreen } from "@/components/super-admin/dashboard/superAdminSettingsScreen";

export const metadata: Metadata = {
  title: "Definições | TUKWENDA",
  description: "Definições da plataforma TUKWENDA.",
};

export default function SuperAdminSettingsPage() {
  return <SuperAdminSettingsScreen />;
}
