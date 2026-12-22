import type { Metadata } from "next";
import { SuperAdminPromotionsScreen } from "@/components/super-admin/dashboard/superAdminPromotionsScreen";

export const metadata: Metadata = {
  title: "Promoções | KATIVA Super Admin",
  description: "Campanhas pré-criadas para os estabelecimentos KATIVA.",
};

export default function SuperAdminPromotionsPage() {
  return <SuperAdminPromotionsScreen />;
}
