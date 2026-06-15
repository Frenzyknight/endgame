import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Cart — Endgame Sling",
  description: "Review your Endgame Sling kit selection.",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mb-10 flex flex-col gap-4">
        <span className="inline-flex w-fit items-center border-2 border-ink bg-ink px-3 py-1 text-xs font-bold uppercase tracking-widest text-paper">
          Cart
        </span>
        <h1 className="text-4xl font-black uppercase leading-[0.9] tracking-tighter sm:text-5xl lg:text-6xl">
          Your carry
        </h1>
      </div>
      <CartView />
    </div>
  );
}
