"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

export function CartBadge() {
  const { count, isReady } = useCart();
  const displayCount = isReady ? count : 0;

  return (
    <Link
      href="/cart"
      aria-label={`View cart (${displayCount} item${displayCount === 1 ? "" : "s"})`}
      className="press relative inline-flex h-11 w-11 items-center justify-center border-2 border-ink bg-paper shadow-hard-sm hover:bg-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink"
    >
      <ShoppingBag className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
      {displayCount > 0 && (
        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-ink bg-red text-xs font-bold text-paper">
          {displayCount}
        </span>
      )}
    </Link>
  );
}
