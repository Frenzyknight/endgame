"use client";

import { useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag, Check } from "lucide-react";
import { Button, LinkButton } from "@/components/ui/Button";
import { useCart, CartItem } from "@/lib/cart";
import { formatCurrency } from "@/lib/store";
import { ENDGAME_DELIVERY_FEE_CENTS } from "@/lib/checkout";

export function CartView() {
  const { items, subtotalCents, count, isReady, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  if (!isReady) {
    return (
      <div className="border-2 border-ink bg-paper p-10 text-center text-sm font-bold uppercase tracking-widest text-ink/50 shadow-hard lg:border-4">
        Loading your cart…
      </div>
    );
  }

  if (placed) {
    return <OrderConfirmation />;
  }

  if (count === 0) {
    return <EmptyCart />;
  }

  const total = subtotalCents + ENDGAME_DELIVERY_FEE_CENTS;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <CartRow key={item.key} item={item} />
        ))}
        <button
          type="button"
          onClick={clearCart}
          className="w-fit text-xs font-bold uppercase tracking-widest text-ink/50 underline underline-offset-4 transition-colors hover:text-red"
        >
          Clear cart
        </button>
      </div>

      <CartSummary
        subtotalCents={subtotalCents}
        deliveryCents={ENDGAME_DELIVERY_FEE_CENTS}
        totalCents={total}
        onCheckout={() => {
          clearCart();
          setPlaced(true);
        }}
      />
    </div>
  );
}

function CartRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeFromCart, getMaxQuantity } = useCart();
  const max = getMaxQuantity(item.key);
  const canIncrement = !Number.isFinite(max) || item.quantity < max;

  return (
    <div className="relative flex flex-col gap-4 border-2 border-ink bg-paper p-5 shadow-hard-md sm:flex-row sm:items-center sm:justify-between lg:border-4">
      <span
        className="absolute right-4 top-4 h-4 w-4 rounded-full border-2 border-ink bg-red"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-1 pr-8">
        <h3 className="text-lg font-bold uppercase tracking-tight">
          {item.shortName}
        </h3>
        <p className="text-sm font-bold text-blue">{item.price}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center border-2 border-ink bg-paper shadow-hard-sm">
          <button
            type="button"
            onClick={() => updateQuantity(item.key, item.quantity - 1)}
            aria-label={`Decrease ${item.shortName} quantity`}
            className="press flex h-10 w-10 items-center justify-center border-r-2 border-ink hover:bg-muted"
          >
            <Minus className="h-4 w-4" strokeWidth={3} />
          </button>
          <span className="flex h-10 w-10 items-center justify-center text-base font-bold">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(item.key, item.quantity + 1)}
            disabled={!canIncrement}
            aria-label={`Increase ${item.shortName} quantity`}
            className="press flex h-10 w-10 items-center justify-center border-l-2 border-ink hover:bg-muted disabled:opacity-30"
          >
            <Plus className="h-4 w-4" strokeWidth={3} />
          </button>
        </div>

        <span className="w-20 text-right text-lg font-black tabular-nums">
          {formatCurrency(item.subtotalCents)}
        </span>

        <button
          type="button"
          onClick={() => removeFromCart(item.key)}
          aria-label={`Remove ${item.shortName}`}
          className="press flex h-10 w-10 items-center justify-center border-2 border-ink bg-paper hover:bg-red hover:text-paper"
        >
          <Trash2 className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

function CartSummary({
  subtotalCents,
  deliveryCents,
  totalCents,
  onCheckout,
}: {
  subtotalCents: number;
  deliveryCents: number;
  totalCents: number;
  onCheckout: () => void;
}) {
  return (
    <div className="h-fit border-2 border-ink bg-paper p-6 shadow-hard-lg lg:sticky lg:top-28 lg:border-4">
      <h2 className="text-2xl font-black uppercase tracking-tight">Summary</h2>
      <dl className="mt-6 flex flex-col gap-3 text-sm font-medium">
        <div className="flex items-center justify-between">
          <dt className="uppercase tracking-wide text-ink/70">Subtotal</dt>
          <dd className="font-bold tabular-nums">
            {formatCurrency(subtotalCents)}
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="uppercase tracking-wide text-ink/70">
            Local delivery
          </dt>
          <dd className="font-bold tabular-nums">
            {formatCurrency(deliveryCents)}
          </dd>
        </div>
        <div className="mt-2 flex items-center justify-between border-t-2 border-ink pt-4 text-lg">
          <dt className="font-black uppercase tracking-wide">Total</dt>
          <dd className="font-black tabular-nums text-blue">
            {formatCurrency(totalCents)}
          </dd>
        </div>
      </dl>

      <Button
        variant="red"
        size="lg"
        className="mt-6 w-full"
        onClick={onCheckout}
      >
        Checkout (demo)
      </Button>
      <p className="mt-3 text-center text-xs font-medium leading-relaxed text-ink/50">
        This is a frontend demo. No payment is processed and no order is placed.
      </p>
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center gap-6 border-2 border-ink bg-paper p-12 text-center shadow-hard-lg lg:border-4">
      <span className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-ink bg-yellow">
        <ShoppingBag className="h-9 w-9" strokeWidth={2.5} />
      </span>
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-black uppercase tracking-tighter">
          Your cart is empty
        </h2>
        <p className="max-w-sm text-sm font-medium text-ink/70">
          Pick a kit and lock in your matchday carry.
        </p>
      </div>
      <LinkButton href="/#product" variant="red" size="lg">
        Shop the kits
      </LinkButton>
    </div>
  );
}

function OrderConfirmation() {
  return (
    <div className="flex flex-col items-center gap-6 border-2 border-ink bg-paper p-12 text-center shadow-hard-lg lg:border-4">
      <span className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-ink bg-blue text-paper">
        <Check className="h-10 w-10" strokeWidth={3} />
      </span>
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-black uppercase tracking-tighter">
          Order placed (demo)
        </h2>
        <p className="max-w-md text-sm font-medium text-ink/70">
          Thanks for the test run. In the live store this is where Square
          checkout would take over. Your cart has been cleared.
        </p>
      </div>
      <LinkButton href="/#product" variant="outline" size="lg">
        Keep shopping
      </LinkButton>
    </div>
  );
}
