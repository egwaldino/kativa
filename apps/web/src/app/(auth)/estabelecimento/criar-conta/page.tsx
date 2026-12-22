import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Criar conta | KATIVA para estabelecimentos",
  description: "Cria a conta do teu estabelecimento na KATIVA.",
};

export default function EstablishmentSignupPage() {
  redirect("/cadastro");
}
