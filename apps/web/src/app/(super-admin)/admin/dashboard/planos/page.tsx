import type { Metadata } from "next";
import { SuperAdminPlansScreen } from "@/components/super-admin/dashboard/superAdminPlansScreen";

export const metadata: Metadata = {
  title: "Planos | TUKWENDA",
  description: "Gestão visual dos planos da plataforma TUKWENDA.",
};

export default function SuperAdminPlansPage() {
  return <SuperAdminPlansScreen />;
}
