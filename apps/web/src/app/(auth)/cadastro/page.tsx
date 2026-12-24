import type { Metadata } from "next";
import { EstablishmentAuthScreen } from "@/components/auth/establishmentAuthScreen";

export const metadata: Metadata = {
  title: "Cadastro | TUKWENDA para estabelecimentos",
  description: "Cria a conta do teu estabelecimento na TUKWENDA.",
};

export default function SignupPage() {
  return <EstablishmentAuthScreen mode="signup" />;
}
