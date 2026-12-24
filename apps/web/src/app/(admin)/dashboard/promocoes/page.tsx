import type { Metadata } from "next";
import { PromotionsContainer } from "@/components/admin/dashboard/promotions-page/promotionsContainer";

export const metadata: Metadata = {
  title: "Promoções - Tukwenda",
  description: "Escolhe entre as promoções pré-criadas pela Tukwenda para o teu estabelecimento.",
};

export default function PromotionsPage() {
  return <PromotionsContainer />;
}
