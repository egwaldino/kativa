import { Suspense } from "react";
import { AgendaContainer } from "@/components/admin/dashboard/agenda-page/agendaContainer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tukwenda - Painel Administrativo",
  description:
    "Visão geral de todos os estabelecimentos da plataforma Tukwenda.",
};

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <main
          className="min-h-screen bg-black"
          aria-label="A carregar agenda"
        />
      }>
      <AgendaContainer />
    </Suspense>
  );
}
