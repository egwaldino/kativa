import type { Metadata } from "next";
import { SuperAdminPlansScreen } from "@/components/super-admin/dashboard/superAdminPlansScreen";

export const metadata: Metadata = {
  title: "Planos | KATIVA Super Admin",
  description: "Gestão visual dos planos da plataforma KATIVA.",
};

export default function SuperAdminPlansPage() {
  return <SuperAdminPlansScreen />;
}
