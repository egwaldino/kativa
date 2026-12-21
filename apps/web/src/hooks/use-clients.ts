"use client";
import { useMemo, useState } from "react";
import { demoClients } from "@/lib/mock-data/clients";

export function useClients() {
  const [query, setQuery] = useState("");
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const filteredClients = useMemo(() => {
    const search = query.trim().toLocaleLowerCase("pt-PT");
    return search ? demoClients.filter((client) => `${client.name} ${client.whatsapp}`.toLocaleLowerCase("pt-PT").includes(search)) : demoClients;
  }, [query]);
  async function copyWhatsApp(phone: string) {
    try { await navigator.clipboard.writeText(phone); setCopiedPhone(phone); window.setTimeout(() => setCopiedPhone((current) => current === phone ? null : current), 1400); }
    catch { setCopiedPhone(null); }
  }
  return { query, setQuery, copiedPhone, filteredClients, copyWhatsApp };
}
