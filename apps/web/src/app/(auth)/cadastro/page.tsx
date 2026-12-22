import type { Metadata } from "next";
import { EstablishmentAuthScreen } from "@/components/auth/establishmentAuthScreen";

export const metadata: Metadata = {
  title: "Cadastro | KATIVA para estabelecimentos",
  description: "Cria a conta do teu estabelecimento na KATIVA.",
};

export default function SignupPage() {
  return <EstablishmentAuthScreen mode="signup" />;
}
