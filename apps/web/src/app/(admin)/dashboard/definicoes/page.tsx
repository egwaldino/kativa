import type { Metadata } from "next";
import { SettingsScreen } from "@/components/admin/dashboard/settings-page/settingsScreen";

export const metadata: Metadata = {
  title: "Definições - Tukwenda",
  description: "Preferências do estabelecimento e das reservas.",
};

export default function SettingsPage() {
  return <SettingsScreen />;
}
