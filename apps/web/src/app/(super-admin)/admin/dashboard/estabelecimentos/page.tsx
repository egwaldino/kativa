import type { Metadata } from "next";
import { SuperAdminEstablishmentsScreen } from "@/components/super-admin/dashboard/superAdminEstablishmentsScreen";

export const metadata: Metadata = {
  title: "Estabelecimentos | TUKWENDA Super Admin",
  description: "Visão dos estabelecimentos registados na TUKWENDA.",
};

export default function SuperAdminEstablishmentsPage() {
  return <SuperAdminEstablishmentsScreen />;
}
