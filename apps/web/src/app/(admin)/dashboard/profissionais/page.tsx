import type { Metadata } from "next";
import { FiUsers } from "react-icons/fi";
import { ComingSoonScreen } from "@/components/admin/dashboard/coming-soon-screen";

export const metadata: Metadata = {
  title: "Profissionais - Tukwenda",
  description: "Em breve: gestão de profissionais e disponibilidades.",
};

export default function ProfessionalsPage() {
  return (
    <ComingSoonScreen
      section="profissionais"
      icon={FiUsers}
      eyebrow="A tua equipa, num só lugar"
      title="Uma nova forma de gerir profissionais está a caminho."
      description="Em breve poderás organizar a equipa, associar serviços a cada profissional e acompanhar as disponibilidades."
      detail="Mais organização para ti e uma melhor experiência para os teus clientes."
    />
  );
}
