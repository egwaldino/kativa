import Link from "next/link";

export function PlansPromotionsNav({ current }: { current: "plans" | "promotions" }) {
  return (
    <nav aria-label="Planos e promoções" className="mb-5 flex w-fit max-w-full items-center gap-1 rounded-xl border border-white/10 bg-[#111111] p-1">
      <Link href="/admin/dashboard/planos" aria-current={current === "plans" ? "page" : undefined} className={`rounded-lg px-3 py-2 text-xs font-medium transition sm:px-4 ${current === "plans" ? "bg-[#B6FF00] text-black" : "text-neutral-400 hover:text-white"}`}>Planos</Link>
      <Link href="/admin/dashboard/promocoes" aria-current={current === "promotions" ? "page" : undefined} className={`rounded-lg px-3 py-2 text-xs font-medium transition sm:px-4 ${current === "promotions" ? "bg-[#B6FF00] text-black" : "text-neutral-400 hover:text-white"}`}>Promoções</Link>
    </nav>
  );
}
