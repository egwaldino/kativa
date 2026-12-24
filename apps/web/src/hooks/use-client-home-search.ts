"use client";

import { useMemo, useState } from "react";
import type { ClientBookingService } from "@/types/client-booking";

export function useClientHomeSearch(services: ClientBookingService[]) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase("pt-PT");
    return query
      ? services.filter((service) => service.name.toLocaleLowerCase("pt-PT").includes(query))
      : services;
  }, [searchQuery, services]);

  function openSearch() {
    setSearchOpen(true);
  }

  function closeSearch() {
    setSearchOpen(false);
    setSearchQuery("");
  }

  return {
    searchOpen,
    searchQuery,
    filteredServices,
    openSearch,
    closeSearch,
    setSearchQuery,
  };
}
