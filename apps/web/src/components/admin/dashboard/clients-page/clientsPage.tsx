"use client";

import { useClients } from "@/hooks/use-clients";
import { ClientsScreen } from "./clientsScreen";

export function ClientsContainer() {
  const clientState = useClients();
  return <ClientsScreen {...clientState} />;
}
