"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button, LinkButton } from "@/components/ui/Button";
import { useCart } from "@/lib/cart";
import { KitKey, KITS } from "@/lib/store";
import { cn } from "@/lib/cn";

export function AddToCart({ kitKey }: { kitKey: KitKey }) {
  const { addToCart, getMaxQuantity, isReady } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");
  const [prevKit, setPrevKit] = useState(kitKey);

  const max = isReady ? getMaxQuantity(kitKey) : Infinity;
  const soldOut = isReady && max <= 0;

  // Reset quantity/feedback on kit change and clamp to available stock —
  // adjusting state during render is the idiomatic alternative to an effect.
  if (kitKey !== prevKit) {
    setPrevKit(kitKey);
    setQuantity(1);
    setFeedback("");
  } else if (Number.isFinite(max) && quantity > Math.max(1, max)) {
    setQuantity(Math.max(1, max));
  }

  const handleAdd = () => {
    if (soldOut) return;
    addToCart(kitKey, quantity);
    setFeedback(
      `Added ${quantity} ${KITS[kitKey].shortName}${quantity > 1 ? "s" : ""} to your cart.`,
    );
  };

  const canIncrement = !Number.isFinite(max) || quantity < max;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-stretch gap-4">
        <div className="flex items-center border-2 border-ink bg-paper shadow-hard-sm">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="press flex h-12 w-12 items-center justify-center border-r-2 border-ink hover:bg-muted disabled:opacity-30"
          >
            <Minus className="h-4 w-4" strokeWidth={3} />
          </button>
          <span
            aria-live="polite"
            className="flex h-12 w-12 items-center justify-center text-lg font-bold"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            disabled={!canIncrement}
            aria-label="Increase quantity"
            className="press flex h-12 w-12 items-center justify-center border-l-2 border-ink hover:bg-muted disabled:opacity-30"
          >
            <Plus className="h-4 w-4" strokeWidth={3} />
          </button>
        </div>

        <Button
          variant="red"
          size="lg"
          onClick={handleAdd}
          disabled={soldOut}
          className="flex-1"
        >
          {soldOut ? "Sold out" : "Add to cart"}
        </Button>
      </div>

      <LinkButton variant="outline" size="lg" href="/cart" shape="square">
        Go to checkout
      </LinkButton>

      {feedback && (
        <p
          aria-live="polite"
          className={cn(
            "border-2 border-ink bg-yellow px-4 py-2 text-sm font-bold uppercase tracking-wide text-ink",
          )}
        >
          {feedback}
        </p>
      )}
      {isReady && Number.isFinite(max) && max > 0 && max <= 3 && (
        <p className="text-xs font-bold uppercase tracking-widest text-red">
          Only {max} left in stock
        </p>
      )}
    </div>
  );
}
