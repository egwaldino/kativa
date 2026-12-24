import { FiCalendar } from "react-icons/fi";
import { formatKwanzas } from "@/lib/format-money";
import type { ClientBookingService, DetailsScreenProps } from "@/types/client-booking";
import type { PriceResult } from "@/types/promotion";
import { PriceWithDiscount } from "../promotions/priceWithDiscount";

export function DetailsScreen({
  name,
  setName,
  phone,
  setPhone,
  service,
  price,
  conditionNotes,
  month,
  day,
  time,
}: DetailsScreenProps) {
  return (
    <section className="px-7 pb-8 pt-4">
      <div className="mb-4">
        <SummaryCard service={service} price={price} conditionNotes={conditionNotes} />
      </div>
      <div className="rounded-[15px] bg-[#262626] p-5">
        <label className="block text-sm font-semibold text-[#7f74ff]">
          Nome completo <span className="text-white">*</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ex: Juliana Martins"
            autoComplete="name"
            className="mt-1 h-10 w-full rounded-xl border border-white bg-transparent px-3 text-base font-normal text-white outline-none placeholder:text-neutral-400 focus:border-[#7f74ff]"
          />
        </label>
        <label className="mt-3 block text-sm font-semibold text-[#7f74ff]">
          Whatsapp <span className="text-white">*</span>
          <div className="mt-1 grid grid-cols-[82px_1fr] gap-3">
            <select
              aria-label="Indicativo do país"
              className="h-10 min-w-0 appearance-none rounded-xl border border-white bg-[#262626] px-3 text-base font-normal text-white">
              <option>+244</option>
            </select>
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Ex: 999 888 777"
              inputMode="tel"
              autoComplete="tel-national"
              className="h-10 w-full min-w-0 rounded-xl border border-white bg-transparent px-3 text-base font-normal text-white outline-none placeholder:text-neutral-400 focus:border-[#7f74ff]"
            />
          </div>
        </label>
        <div className="mt-7 rounded-xl bg-black p-5 text-xs leading-[1.4] text-neutral-400">
          <p className="font-bold text-[#7f74ff]">Política de cancelamento:</p>
          <p className="mt-1">
            Podes cancelar ou remarcar até 24h antes do horário reservado.
          </p>
          <p className="mt-3 font-bold text-[#7f74ff]">
            Informações adicionais:
          </p>
          <p className="mt-1">
            Ao fazer reservas com a Castellino, poderás receber comunicações
            específicas da tua marcação em nome da Tukwenda App.
          </p>
          <p className="mt-3">
            Inclui confirmações, recibos e lembretes via whatsapp.
          </p>
        </div>
        <div className="mt-5 border-t border-neutral-700 pt-4 text-xs text-neutral-300">
          <p className="flex items-center gap-2">
            <FiCalendar aria-hidden="true" />{" "}
            {new Intl.DateTimeFormat("pt-PT", {
              day: "numeric",
              month: "long",
              year: "numeric",
            }).format(
              new Date(month.getFullYear(), month.getMonth(), day),
            )}{" "}
            às {time}
          </p>
        </div>
      </div>
      <div className="my-5 flex items-center justify-center gap-3 py-3">
        <span className="text-[9px] font-bold text-[#7f74ff]">TUKWENDA</span>
        <div>
          <p className="text-xs font-bold">
            Desenvolva a sua marca com Tukwenda App
          </p>
          <p className="text-[10px] text-neutral-400">
            Ter reservas nunca foi tão fácil
          </p>
        </div>
      </div>
    </section>
  );
}

function SummaryCard({
  service,
  price,
  conditionNotes,
}: {
  service: ClientBookingService;
  price: PriceResult;
  conditionNotes: string[];
}) {
  return (
    <div className="rounded-[13px] bg-[#262626] px-5 py-3">
      <div className="flex min-h-[47px] items-center">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-[#7f74ff]">Pagas no local</p>
            <PriceWithDiscount
              original={price.originalPrice}
              total={price.total}
              className="shrink-0 text-sm font-bold"
            />
          </div>
          <p className="mt-1 text-sm font-bold">
            {service.name}{" "}
            <span className="ml-2 text-xs font-normal text-neutral-300">
              {service.duration}min
            </span>
          </p>
        </div>
      </div>
      {price.promotion && (
        <p className="mt-2 border-t border-neutral-700 pt-2 text-xs text-[#9b91ff]">
          Promoção {price.promotion.title} ({price.promotion.discountPercent}%): −AOA{" "}
          {formatKwanzas(price.discountAmount)}
        </p>
      )}
      {!price.promotion &&
        conditionNotes.map((note) => (
          <p key={note} className="mt-2 border-t border-neutral-700 pt-2 text-xs text-neutral-400">
            Promoção com condições: {note}
          </p>
        ))}
    </div>
  );
}
