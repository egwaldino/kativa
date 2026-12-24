import type { Metadata } from "next";
import { Suspense } from "react";
import { SuperAdminEstablishmentDetailsScreen } from "@/components/super-admin/dashboard/superAdminEstablishmentDetailsScreen";

export const metadata: Metadata = {
  title: "Detalhes do estabelecimento | TUKWENDA",
  description: "Informações de conta e subscrição do estabelecimento.",
};

async function EstablishmentDetails({
  params,
}: Pick<PageProps<"/admin/dashboard/estabelecimentos/[slug]">, "params">) {
  const { slug } = await params;
  return <SuperAdminEstablishmentDetailsScreen slug={slug} />;
}

export default function SuperAdminEstablishmentDetailsPage({
  params,
}: PageProps<"/admin/dashboard/estabelecimentos/[slug]">) {
  return (
    <Suspense
      fallback={
        <main className="min-h-dvh bg-black p-6 text-sm text-neutral-400">
          A carregar detalhes do estabelecimento...
        </main>
      }>
      <EstablishmentDetails params={params} />
    </Suspense>
  );
}
