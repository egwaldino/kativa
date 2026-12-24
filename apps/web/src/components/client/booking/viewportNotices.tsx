import { FiSmartphone } from "react-icons/fi";

// Avisos para ecrãs fora do tamanho de telefone: demasiado largos ou demasiado estreitos.
export function ViewportNotices() {
  return (
    <>
      <section className="relative hidden min-h-dvh overflow-hidden bg-[#09090b] px-6 text-white min-[640px]:grid min-[640px]:place-items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(91,78,255,0.2),transparent_42%)]"
        />
        <div className="relative mx-auto flex w-full max-w-md flex-col items-center text-center">
          <p className="mb-12 text-lg font-bold tracking-[0.3em]">TUKWENDA</p>
          <div className="grid size-24 place-items-center rounded-[30px] border border-white/10 bg-white/[0.04] shadow-[0_0_70px_rgba(91,78,255,0.16)]">
            <FiSmartphone
              aria-hidden="true"
              className="size-11 text-[#9b91ff]"
              strokeWidth={1.4}
            />
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#9b91ff]">
            Uma experiência pensada para ti
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            A tua próxima reserva começa no telefone.
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-400 sm:text-base">
            Abre esta página no telemóvel para explorar os serviços e marcar a
            tua visita com mais conforto.
          </p>
          <div className="mt-10 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-neutral-400">
            <span className="size-1.5 rounded-full bg-[#8b7cff]" />
            Disponível em ecrãs de telefone
          </div>
        </div>
      </section>
      <section className="relative hidden min-h-dvh overflow-hidden bg-[#09090b] px-5 text-white max-[319px]:grid max-[319px]:place-items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(91,78,255,0.18),transparent_44%)]"
        />
        <div className="relative mx-auto flex w-full max-w-xs flex-col items-center text-center">
          <p className="mb-10 text-sm font-bold tracking-[0.3em]">TUKWENDA</p>
          <div className="grid size-20 place-items-center rounded-[26px] border border-white/10 bg-white/[0.04]">
            <FiSmartphone
              aria-hidden="true"
              className="size-9 text-[#9b91ff]"
              strokeWidth={1.4}
            />
          </div>
          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b91ff]">
            Quase lá
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Precisamos de um pouco mais de espaço.
          </h1>
          <p className="mt-3 text-sm leading-6 text-neutral-400">
            Esta página de reservas funciona melhor num ecrã com pelo menos
            320 px de largura. Experimenta um telefone maior ou roda o teu
            dispositivo.
          </p>
        </div>
      </section>
    </>
  );
}
