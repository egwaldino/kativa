"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import {
  FiCheck,
  FiClock,
  FiCopy,
  FiInstagram,
  FiMapPin,
  FiMessageCircle,
  FiPhone,
  FiSearch,
} from "react-icons/fi";
import { PriceWithDiscount } from "../promotions/priceWithDiscount";
import { PromotionsBanner } from "../promotions/promotionsBanner";
import type {
  ClientHomeNavbarProps,
  ClientHomeProps,
} from "@/types/client-booking";

export function ClientHome({ services, promotions, offerFor, onBook }: ClientHomeProps) {
  return (
    <div className="bg-black pb-[100px] text-white">
      <section className="px-4.5 pb-5 pt-4">
        <div className="flex items-center gap-3">
          <div className="grid size-19 shrink-0 place-items-center rounded-full border border-white/15 bg-[#171717] text-lg font-semibold">
            CN
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-semibold">Castellino Nails</h1>
            <div className="mt-2 grid grid-cols-3 gap-1 text-sm leading-tight">
              <p>
                <strong className="block font-semibold">18</strong>
                <span>serviços</span>
              </p>
              <p>
                <strong className="block font-semibold">768</strong>
                <span>clientes</span>
              </p>
              <p>
                <strong className="block font-semibold">102</strong>
                <span>reservas</span>
              </p>
            </div>
          </div>
        </div>
        <p className="mt-5 text-sm leading-[1.3] text-neutral-200">
          Beleza, elegância e cuidado em cada detalhe. Especialistas em unhas,
          estética e bem-estar.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <a
            href="https://wa.me/244964443222"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#5b4eff] text-sm font-medium text-white">
            <FiMessageCircle aria-hidden="true" className="size-3.5" /> Whatsapp
          </a>
          <a
            href="https://maps.google.com/?q=Luanda+Angola"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#5b4eff] text-sm font-medium text-white">
            <FiMapPin aria-hidden="true" className="size-3.5" /> Como chegar
          </a>
        </div>
      </section>

      <PromotionsBanner promotions={promotions} />

      {services.length === 0 && (
        <p className="px-4.5 py-10 text-center text-sm text-neutral-400">
          Nenhum serviço encontrado.
        </p>
      )}
      {services.map((service) => (
        <ServiceCard key={service.name} service={service} offerFor={offerFor} onBook={onBook} />
      ))}
    </div>
  );
}

function ServiceCard({
  service,
  offerFor,
  onBook,
}: {
  service: ClientHomeProps["services"][number];
  offerFor: ClientHomeProps["offerFor"];
  onBook: ClientHomeProps["onBook"];
}) {
  const offer = offerFor(service);
  const images = service.galleryImages ?? [service.image];
  const [activeImage, setActiveImage] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pointerStartX.current === null) return;

    const distance = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(distance) < 40) return;

    setActiveImage((current) =>
      distance < 0
        ? Math.min(current + 1, images.length - 1)
        : Math.max(current - 1, 0),
    );
  }

  return (
    <article className="mb-5 bg-black last:mb-0">
      <div
        className="relative h-82.5 w-full touch-pan-y overflow-hidden"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}>
        <div
          className="flex h-full w-full transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeImage * 100}%)` }}>
          {images.map((image, index) => (
            <div key={image} className="relative h-full w-full shrink-0">
              <Image
                src={image}
                alt={`Imagem ${index + 1} de ${service.name.toLocaleLowerCase("pt-PT")}`}
                fill
                sizes="440px"
                draggable={false}
                className="pointer-events-none object-cover"
                aria-hidden={index !== activeImage}
              />
            </div>
          ))}
        </div>
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/25 px-2 py-1 backdrop-blur-md">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={`Ver imagem ${index + 1} de ${images.length}`}
                aria-current={index === activeImage}
                onClick={() => setActiveImage(index)}
                className={`size-2 rounded-full transition-colors motion-reduce:transition-none ${index === activeImage ? "bg-[#5b4eff]" : "bg-white/70"}`}
              />
            ))}
          </div>
        )}
      </div>
      <div className="flex min-h-18 items-center justify-between gap-3 px-4.5 py-3">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold">{service.name}</h2>
          <p className="mt-1 text-xs">
            <PriceWithDiscount
              original={offer.price.originalPrice}
              total={offer.price.total}
              className="font-semibold"
            />
            <span className="ml-2 text-neutral-400">{service.duration}min</span>
          </p>
          {offer.notes.map((note) => (
            <p key={note} className="mt-1 text-[11px] text-[#9b91ff]">
              {note}
            </p>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onBook(service)}
          className="h-10 shrink-0 rounded-xl bg-[#5b4eff] px-4 text-sm font-medium text-white">
          Marcar
        </button>
      </div>
    </article>
  );
}

export function ClientHomeNavbar({
  searchOpen,
  searchQuery,
  onOpenSearch,
  onCloseSearch,
  onSearchQueryChange,
}: ClientHomeNavbarProps) {
  const [activeLink, setActiveLink] = useState("Início");
  const [shareOpen, setShareOpen] = useState(false);
  const [contactsOpen, setContactsOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const publicLink = "https://www.castelline.tukwenda.ao";

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  const links = [
    {
      label: "Início",
      src: "/icons/clientHome/homeIcon.svg",
      width: 22,
      height: 22,
    },
    {
      label: "Pesquisar",
      src: "/icons/clientHome/searchIcon.svg",
      width: 24,
      height: 24,
    },
    {
      label: "Partilhar",
      src: "/icons/clientHome/chatIcon.svg",
      width: 24,
      height: 22,
    },
    {
      label: "Contactos",
      src: "/icons/clientHome/contactsIcon.svg",
      width: 24,
      height: 24,
    },
  ];

  async function copyPublicLink() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(publicLink);
      } else {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = publicLink;
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(temporaryInput);
        if (!copied) throw new Error("Não foi possível copiar o link.");
      }
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 1600);
    } catch {
      setLinkCopied(false);
    }
  }

  return (
    <>
      <div
        role="dialog"
        aria-label="Pesquisar serviços"
        aria-hidden={!searchOpen}
        className={`fixed bottom-25.5 left-1/2 z-40 w-[410px] max-w-[calc(100vw-24px)] -translate-x-1/2 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${searchOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}>
        <div className="relative flex h-[62px] items-center gap-5 rounded-[24px] border-[0.5px] border-[#3F3F46] bg-[#18181B]/20 px-4 text-white shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.12)] backdrop-blur-2xl">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[24px] bg-linear-to-b from-white/[0.08] to-transparent"
          />
          <FiSearch
            aria-hidden="true"
            className="relative size-6 shrink-0 text-white/85"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchQueryChange(event.target.value)}
            placeholder="Pesquisar serviços"
            aria-label="Pesquisar serviços"
            tabIndex={searchOpen ? 0 : -1}
            className="relative min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/80"
          />
        </div>
      </div>
      <div
        role="dialog"
        aria-label="Partilha o link com os teus amigos/as"
        aria-hidden={!shareOpen}
        className={`fixed bottom-[102px] left-1/2 z-40 w-[410px] max-w-[calc(100vw-24px)] -translate-x-1/2 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${shareOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}>
        <div className="relative rounded-[24px] border-[0.5px] border-[#3F3F46] bg-[#18181B]/20 p-4 text-white shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.12)] backdrop-blur-2xl">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[24px] bg-linear-to-b from-white/[0.08] to-transparent"
          />
          <p className="relative mb-3 text-sm font-semibold text-white">
            Partilha o link com os teus amigos/as
          </p>
          <div className="relative flex h-14 items-center gap-2 rounded-[18px] border border-white/80 px-4">
            <span className="min-w-0 flex-1 truncate text-sm">
              {publicLink}
            </span>
            <button
              type="button"
              onClick={copyPublicLink}
              aria-label={linkCopied ? "Link copiado" : "Copiar link"}
              className="grid size-9 shrink-0 place-items-center rounded-lg text-white transition-colors hover:bg-white/10 motion-reduce:transition-none">
              {linkCopied ? (
                <FiCheck aria-hidden="true" className="size-5" />
              ) : (
                <FiCopy aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>
      <div
        role="dialog"
        aria-label="Contactos"
        aria-hidden={!contactsOpen}
        className={`fixed bottom-[102px] left-1/2 z-40 w-102.5 max-w-[calc(100vw-24px)] -translate-x-1/2 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${contactsOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}>
        <div className="relative rounded-[24px] border-[0.5px] border-[#3F3F46] bg-[#18181B]/20 p-5 text-white shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.12)] backdrop-blur-2xl">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[24px] bg-linear-to-b from-white/[0.08] to-transparent"
          />
          <div className="relative">
            <h2 className="mb-4 text-base font-semibold">Contactos</h2>
            <a
              href="tel:+244964443222"
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#5b4eff] text-sm font-semibold">
              <FiPhone aria-hidden="true" className="size-3.5" /> Ligar
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="mt-2.5 flex h-11 items-center justify-center gap-2 rounded-xl bg-white/10 text-sm font-semibold">
              <FiInstagram aria-hidden="true" className="size-4" /> Instagram
            </a>
            <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] gap-3">
              <div className="flex min-w-0 items-start gap-2.5">
                <FiMapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-white"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold">Rua 25, Patriota</p>
                  <p className="mt-0.5 text-xs leading-4 text-white/55">
                    Junto a casa dos frescos,
                    <br />
                    Luanda - Angola
                  </p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Rua+do+Patriota+25+Luanda"
                target="_blank"
                rel="noreferrer"
                className="pt-0.5 text-right text-sm font-semibold text-white">
                Abrir no mapa
              </a>
            </div>
            <div className="mt-6 flex items-start gap-2.5">
              <FiClock
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-white"
              />
              <div className="min-w-0 flex-1 text-xs">
                <p className="mb-1.5 text-sm font-semibold">Horário</p>
                <div className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-white/55">
                  <span>Segunda a sexta</span>
                  <span className="text-white">09:00 - 19:00</span>
                  <span>Sábado</span>
                  <span className="text-white">09:00 - 16:00</span>
                  <span>Domingo</span>
                  <span className="text-white">Fechado</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <nav
        aria-label="Navegação da página"
        className="fixed bottom-7 left-1/2 z-30 flex h-[62px] w-[410px] max-w-[calc(100vw-24px)] -translate-x-1/2 items-center justify-around overflow-hidden rounded-[24px] border-[0.5px] border-[#3F3F46] bg-[#18181B]/20 px-2 text-white shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.12)] backdrop-blur-2xl">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/[0.08] to-transparent"
        />
        {links.map(({ label, src, width, height }) => {
          const active = activeLink === label;

          return (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-current={active ? "page" : undefined}
              onClick={() => {
                if (label === "Pesquisar") {
                  setShareOpen(false);
                  setContactsOpen(false);
                  if (searchOpen) {
                    onCloseSearch();
                  } else {
                    onOpenSearch();
                  }
                } else if (label === "Partilhar") {
                  setContactsOpen(false);
                  if (searchOpen) onCloseSearch();
                  setShareOpen(!shareOpen);
                } else if (label === "Contactos") {
                  setShareOpen(false);
                  if (searchOpen) onCloseSearch();
                  setContactsOpen(!contactsOpen);
                } else {
                  setShareOpen(false);
                  setContactsOpen(false);
                  if (searchOpen) onCloseSearch();
                }

                setActiveLink(
                  label === "Pesquisar" && searchOpen
                    ? "Início"
                    : label === "Partilhar" && shareOpen
                      ? "Início"
                      : label === "Contactos" && contactsOpen
                        ? "Início"
                        : label,
                );
              }}
              className={`relative grid place-items-center transition-[width,height,background-color,border-radius] duration-200 ease-out motion-reduce:transition-none ${active ? "h-[42px] w-12 rounded-[17px] bg-white/24" : "size-11 rounded-full bg-transparent"}`}>
              <Image
                src={src}
                alt=""
                aria-hidden="true"
                width={width}
                height={height}
                className="shrink-0"
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
