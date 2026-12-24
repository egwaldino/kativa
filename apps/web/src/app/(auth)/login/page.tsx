import type { Metadata } from "next";
import { EstablishmentAuthScreen } from "@/components/auth/establishmentAuthScreen";

export const metadata: Metadata = {
  title: "Entrar | TUKWENDA",
  description: "Entra na tua conta TUKWENDA.",
};

export default function LoginPage() {
  return <EstablishmentAuthScreen mode="login" />;
}
