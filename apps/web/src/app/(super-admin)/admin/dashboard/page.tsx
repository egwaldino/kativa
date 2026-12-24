import type { Metadata } from "next";
import { SuperAdminDashboardScreen } from "@/components/super-admin/dashboard/superAdminDashboardScreen";

export const metadata: Metadata = {
  title: "Visão geral | TUKWENDA",
  description: "Visão geral da plataforma TUKWENDA.",
};

export default function SuperAdminDashboardPage() {
  return <SuperAdminDashboardScreen />;
}
