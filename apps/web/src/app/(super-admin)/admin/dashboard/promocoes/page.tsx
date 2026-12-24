import type { Metadata } from "next";
import { SuperAdminPromotionsScreen } from "@/components/super-admin/dashboard/superAdminPromotionsScreen";

export const metadata: Metadata = {
  title: "Promoções | TUKWENDA",
  description: "Campanhas pré-criadas para os estabelecimentos TUKWENDA.",
};

export default function SuperAdminPromotionsPage() {
  return <SuperAdminPromotionsScreen />;
}
