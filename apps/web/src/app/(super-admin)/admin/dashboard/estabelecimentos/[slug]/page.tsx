import type { Metadata } from "next";
import { SuperAdminEstablishmentDetailsScreen } from "@/components/super-admin/dashboard/superAdminEstablishmentDetailsScreen";

export const metadata: Metadata = {
  title: "Detalhes do estabelecimento | KATIVA Super Admin",
  description: "Informações de conta e subscrição do estabelecimento.",
};

export default async function SuperAdminEstablishmentDetailsPage({
  params,
}: PageProps<"/admin/dashboard/estabelecimentos/[slug]">) {
  const { slug } = await params;
  return <SuperAdminEstablishmentDetailsScreen slug={slug} />;
}
