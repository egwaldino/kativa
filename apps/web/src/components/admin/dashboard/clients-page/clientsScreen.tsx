"use client";
import { DashboardSidebar } from "../dashboard-sidebar";
import { FiCheck, FiCopy, FiSearch } from "react-icons/fi";
import type { ClientsScreenProps } from "@/types/client";


export function ClientsScreen({
  query,
  setQuery,
  copiedPhone,
  filteredClients,
  copyWhatsApp,
}: ClientsScreenProps) {

  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-black text-white">
      <DashboardSidebar section="clientes" />
      <main className="h-dvh min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-clip px-3 py-4 sm:px-6 sm:py-5 lg:px-7 lg:py-7">
          <>
      <header className="mb-5 flex flex-col gap-4 sm:mb-6 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Clientes
          </h1>
          <p className="mt-1 text-sm text-neutral-400 sm:text-base">
            Consulta contactos e o histórico de reservas num só lugar.
          </p>
        </div>
        <label className="relative block w-full md:max-w-xs">
          <FiSearch
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
          />
          <span className="sr-only">Pesquisar nome ou WhatsApp</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Pesquisar nome ou WhatsApp"
            className="h-11 w-full rounded-xl border border-white/15 bg-black pl-10 pr-3 text-base text-white outline-none placeholder:text-neutral-400 focus:border-white/40 sm:text-sm"
          />
        </label>
      </header>
      <section
        aria-label="Lista de clientes"
        className="overflow-hidden rounded-xl border border-white/10 bg-[#111111]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-175 table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[25%]" />
              <col className="w-[20%]" />
              <col className="w-[18%]" />
              <col className="w-[20%]" />
              <col className="w-[17%]" />
            </colgroup>
            <thead className="bg-[#1d1d1d] text-xs font-medium uppercase text-neutral-100">
              <tr>
                <th
                  scope="col"
                  className="border-b border-white/10 px-4 py-3 sm:px-5">
                  Nome
                </th>
                <th
                  scope="col"
                  className="border-b border-white/10 px-4 py-3 sm:px-5">
                  WhatsApp
                </th>
                <th
                  scope="col"
                  className="border-b border-white/10 px-4 py-3 sm:px-5">
                  Última reserva
                </th>
                <th
                  scope="col"
                  className="border-b border-white/10 px-4 py-3 sm:px-5">
                  Último serviço
                </th>
                <th
                  scope="col"
                  className="border-b border-white/10 px-4 py-3 sm:px-5">
                  Reservas
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm text-neutral-300">
              {filteredClients.map((client) => (
                <tr key={client.whatsapp} className="h-14.25">
                  <th
                    scope="row"
                    className="truncate px-4 py-3 font-medium text-neutral-100 sm:px-5">
                    {client.name}
                  </th>
                  <td className="px-4 py-3 sm:px-5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => copyWhatsApp(client.whatsapp)}
                        aria-label={`Copiar WhatsApp de ${client.name}`}
                        title={
                          copiedPhone === client.whatsapp
                            ? "Copiado"
                            : "Copiar WhatsApp"
                        }
                        className="grid size-6 shrink-0 touch-manipulation cursor-pointer place-items-center rounded text-neutral-200 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white">
                        {copiedPhone === client.whatsapp ? (
                          <FiCheck
                            aria-hidden="true"
                            className="size-4 text-emerald-400"
                          />
                        ) : (
                          <FiCopy aria-hidden="true" className="size-4" />
                        )}
                      </button>
                      <span className="truncate">{client.whatsapp}</span>
                    </div>
                  </td>
                  <td className="truncate px-4 py-3 sm:px-5">
                    {client.lastReservation}
                  </td>
                  <td className="truncate px-4 py-3 sm:px-5">
                    {client.lastService}
                  </td>
                  <td className="px-4 py-3 sm:px-5">{client.reservations}</td>
                </tr>
              ))}
              {filteredClients.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-sm text-neutral-400">
                    Nenhum cliente encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <footer className="border-t border-white/10 px-4 py-3 text-xs text-neutral-400 sm:px-5">
          {filteredClients.length}{" "}
          {filteredClients.length === 1 ? "cliente" : "clientes"}
        </footer>
      </section>
    </>
      </main>
    </div>
  );
}
