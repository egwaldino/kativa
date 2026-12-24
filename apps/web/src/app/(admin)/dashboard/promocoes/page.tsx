import type { Metadata } from "next";
import { FiTag } from "react-icons/fi";
import { ComingSoonScreen } from "@/components/admin/dashboard/coming-soon-screen";

export const metadata: Metadata = {
  title: "Promoções e ofertas - Tukwenda",
  description: "Em breve: campanhas e ofertas para o teu estabelecimento.",
};

export default function PromotionsPage() {
  return (
    <ComingSoonScreen
      section="promocoes"
      icon={FiTag}
      eyebrow="Mais formas de crescer"
      title="As tuas próximas ofertas estão a caminho."
      description="Em breve poderás criar promoções, destacar campanhas e atrair mais clientes para os teus serviços."
      detail="Prepara ideias para a próxima campanha do teu estabelecimento."
    />
  );
}
