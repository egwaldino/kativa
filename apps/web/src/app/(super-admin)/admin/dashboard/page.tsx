import type { Metadata } from "next";
import { SuperAdminDashboardScreen } from "@/components/super-admin/dashboard/superAdminDashboardScreen";

export const metadata: Metadata = {
  title: "Visão geral | KATIVA Super Admin",
  description: "Visão geral da plataforma KATIVA.",
};

export default function SuperAdminDashboardPage() {
  return <SuperAdminDashboardScreen />;
}
