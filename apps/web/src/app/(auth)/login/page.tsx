import type { Metadata } from "next";
import { EstablishmentAuthScreen } from "@/components/auth/establishmentAuthScreen";

export const metadata: Metadata = {
  title: "Entrar | KATIVA",
  description: "Entra na tua conta KATIVA.",
};

export default function LoginPage() {
  return <EstablishmentAuthScreen mode="login" />;
}
